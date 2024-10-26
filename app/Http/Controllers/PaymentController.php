<?php

namespace App\Http\Controllers;

use App\Models\Client;
use App\Models\Journey;
use App\Models\Payment;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;

class PaymentController extends Controller
{
    public function confirmarPagamento(Request $request)
    {
        Log::info('Webhook recebido: ', $request->all());

        $webhookData = $request->all();
        $orderId = $webhookData['id'];
        $webhookStatus = $webhookData['charges'][0]['status'];
        $items = $webhookData['items'] ?? [];
        $numerosExtraidos = [];

        foreach ($items as $item) {
            if (preg_match('/\d+$/', $item['name'], $matches)) {
                $numerosExtraidos[] = $matches[0];
                Log::info('Número extraído do item: ' . $matches[0]);
            } else {
                Log::info('Nenhum número encontrado no nome do item: ' . $item['name']);
            }
        }

        $numerosExtraidosString = implode(',', $numerosExtraidos);

        if ($webhookStatus === 'PAID') {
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
                    'type' => $numerosExtraidosString
                ]
            );

            if (strpos($client->type, '3') !== false) {
                Journey::create(['client_id' => $client->id]);
            }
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
