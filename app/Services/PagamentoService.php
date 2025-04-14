<?php

namespace App\Services;

use App\Jobs\ProcessarEventoSeguro;
use App\Models\Client;
use App\Models\InsuranceSubmission;
use App\Models\Journey;
use App\Models\JourneyBiotourist;
use Illuminate\Support\Facades\Log;

class PagamentoService
{
    public function processar(array $webhookData): void
    {
        $orderId = $webhookData['id'];
        $webhookStatus = $webhookData['charges'][0]['status'];
        $items = $webhookData['items'] ?? [];

        $dadosExtraidos = [];

        foreach ($items as $item) {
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

                        $cartId = $produtoTipo1['cart_id'];
                        $insurance = InsuranceSubmission::where('cart_id', $cartId)->first();

                        if ($insurance) {
                            $payload = $insurance->payload;
                            ProcessarEventoSeguro::dispatchSync($payload, $cartId);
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
}
