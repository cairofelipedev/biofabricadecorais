<?php

namespace App\Http\Controllers;

use App\Models\Client;
use App\Models\InsuranceSubmission;
use App\Models\Journey;
use App\Models\JourneyBiotourist;
use App\Models\Payment;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class PaymentController extends Controller
{
    public function confirmarPagamento(Request $request)
    {
        $webhookData = $request->all();
        Log::info('Webhook recebido: ', $webhookData);

        if (!isset($webhookData['id']) || !isset($webhookData['charges'])) {
            Log::warning('Webhook ignorado: estrutura não reconhecida.', $webhookData);
            return response()->json(['message' => 'Webhook notificationCode.'], 200);
        }

        $orderId = $webhookData['id'];
        $webhookStatus = $webhookData['charges'][0]['status'];
        $items = $webhookData['items'] ?? [];

        $dadosExtraidos = [];

        foreach ($items as $item) {
            // Extrai tipo, product_id e cart_id do nome (formato: "Nome - tipo,product_id,cart_id")
            if (preg_match('/- (\d+),(\d+),(\d+)/', $item['name'], $matches)) {
                $dadosExtraidos[] = [
                    'tipo' => $matches[1],
                    'product_id' => $matches[2],
                    'cart_id' => $matches[3],
                ];

                Log::info('Dados extraídos do item:', [
                    'tipo' => $matches[1],
                    'product_id' => $matches[2],
                    'cart_id' => $matches[3]
                ]);
            }
        }

        if ($webhookStatus === 'PAID') {
            $types = array_column($dadosExtraidos, 'tipo');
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
                    'type' => $typesString,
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


            foreach ($typesUnicos as $tipo) {
                switch ($tipo) {
                    case '1':
                        $produtoTipo1 = collect($dadosExtraidos)->firstWhere('tipo', '1');
                        if ($produtoTipo1) {
                            JourneyBiotourist::create([
                                'client_id' => $client->id,
                                'experience' => $produtoTipo1['product_id'],
                                'send_guide' => false,
                            ]);

                            Log::info('JourneyBiotourist criado.', [
                                'client_id' => $client->id,
                                'experience' => $produtoTipo1['product_id'],
                            ]);

                            // Enviar payload do seguro se existir
                            $cartId = $produtoTipo1['cart_id'];
                            $insurance = InsuranceSubmission::where('cart_id', $cartId)->first();

                            if ($insurance) {
                                $payload = $insurance->payload;

                                try {
                                    $response = Http::post(route('criar-evento'), $payload);

                                    Log::info('Requisição para criarEvento enviada.', [
                                        'cart_id' => $cartId,
                                        'payload' => $payload,
                                        'resposta' => $response->json(),
                                    ]);
                                } catch (\Exception $e) {
                                    Log::error('Erro ao enviar para criarEvento', [
                                        'cart_id' => $cartId,
                                        'erro' => $e->getMessage(),
                                    ]);
                                }
                            } else {
                                Log::warning('Nenhum registro de InsuranceSubmission encontrado para o cart_id.', [
                                    'cart_id' => $cartId
                                ]);
                            }
                        }
                        break;

                    case '2':
                        Journey::create([
                            'client_id' => $client->id,
                        ]);
                        Log::info("Journey criada para tipo $tipo", [
                            'client_id' => $client->id,
                        ]);
                        break;
                }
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
