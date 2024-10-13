<?php

namespace App\Http\Controllers;

use App\Models\Client;
use App\Models\Payment;
use Illuminate\Http\Request;

use Illuminate\Support\Facades\Log;

class PaymentController extends Controller
{
    public function confirmarPagamento(Request $request)
    {
        Log::info('Webhook recebido: ', $request->all());

        // Obtém o ID da ordem e o status do webhook
        $webhookData = $request->all();
        $orderId = $webhookData['id'];
        $webhookStatus = $webhookData['charges'][0]['status'];

        // Verifica e registra os números no final do nome dos itens
        $items = $webhookData['items'] ?? [];

        foreach ($items as $item) {
            if (preg_match('/\d+$/', $item['name'], $matches)) {
                $numeroExtraido = $matches[0]; // Captura o número final
                $numerosExtraidos[] = $numeroExtraido; // Adiciona o número ao array
                Log::info('Número extraído do item: ' . $numeroExtraido);
            } else {
                Log::info('Nenhum número encontrado no nome do item: ' . $item['name']);
            }
        }

        $numerosExtraidosString = implode(',', $numerosExtraidos);
        
        Client::updateOrCreate(
            ['email' => $webhookData['customer']['email']], // Busca pelo email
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
                'postal_code' =>  $webhookData['shipping']['address']['postal_code'],
                'type' => $numerosExtraidosString // Salva os tipos extraídos como string
            ]
        );

        // Busca o Payment com o order_id igual ao id do webhook
        $payment = Payment::where('order_id', $orderId)->first();

        if ($payment) {
            // Atualiza o status do Payment com o status recebido no webhook
            $payment->status = $webhookStatus;
            $payment->save();

            // Log do status atualizado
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
