<?php

namespace App\Http\Controllers;

use App\Models\Client;
use App\Models\Journey;
use App\Models\Payment;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Support\Facades\Storage;

class PaymentController extends Controller
{
    public function confirmarPagamento(Request $request)
    {
        Log::info('Webhook recebido: ', $request->all());

        $webhookData = $request->all();
        $orderId = $webhookData['id'];
        $webhookStatus = $webhookData['charges'][0]['status'];
        $items = $webhookData['items'] ?? [];
        // $numerosExtraidos = [];

        $productIds = [];
        $cartIds = [];
        $types = [];

        foreach ($items as $item) {
            // Extrai tipo, product_id e cart_id do nome (formato: "Nome - tipo,product_id,cart_id")
            if (preg_match('/- (\d+),(\d+),(\d+)/', $item['name'], $matches)) {
                $types[] = $matches[1];  // Tipo do produto
                $productIds[] = $matches[2]; // ID do produto
                $cartIds[] = $matches[3]; // ID do carrinho

                Log::info('Dados extraídos do item:', [
                    'tipo' => $matches[1],
                    'product_id' => $matches[2],
                    'cart_id' => $matches[3]
                ]);
            }
        }

        if ($webhookStatus === 'PAID') {
            $typesUnicos = array_unique($types);
            $typesString = implode(',', $typesUnicos);

            $client = Client::updateOrCreate(
                ['email' => $webhookData['customer']['email']],
                [
                    'name' => $webhookData['customer']['name'],
                    'cpf_cnpj' => $webhookData['customer']['tax_id'],
                    'street' => $webhookData['shipping']['address']['street'],
                    'number' => $webhookData['shipping']['address']['number'],
                    'complement' => $webhookData['shipping']['address']['complement'],
                    'locality' => $webhookData['shipping']['address']['locality'],
                    'city' => $webhookData['shipping']['address']['city'],
                    'region_code' => $webhookData['shipping']['address']['region_code'],
                    'country' => $webhookData['shipping']['address']['country'],
                    'postal_code' => $webhookData['shipping']['address']['postal_code'],
                    'type' => $typesString, // Aqui atualizamos com todos os tipos únicos
                ]
            );

            if (!$client) {
                Log::error('Erro ao criar ou atualizar o cliente', ['data' => $webhookData['customer']]);
                throw new \Exception('Falha ao criar ou atualizar cliente.');
            }

            Log::info('Cliente criado ou atualizado com sucesso.', [
                'client_id' => $client->id,
                'types' => $typesUnicos
            ]);
        }

        $payment = Payment::where('order_id', $orderId)->first();

        if ($payment) {
            $payment->status = $webhookStatus;
            $payment->save();

            Log::info('Status do Payment atualizado com sucesso', [
                'order_id' => $orderId,
                'novo_status' => $webhookStatus
            ]);
        } else {
            Log::info('Payment não encontrado', ['order_id' => $orderId]);
        }

        return response()->json(['status' => 'success'], 200);
    }
}
