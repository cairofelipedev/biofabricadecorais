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
        $numerosExtraidos = [];

        foreach ($items as $item) {
            if (preg_match('/(\d+),/', $item['name'], $matches)) {
                $numerosExtraidos[] = $matches[1]; // Captura o número antes da vírgula
                Log::info('Número extraído do item: ' . $matches[1]);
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

            if (!$client) {
                Log::error('Erro ao criar ou atualizar o cliente: ', ['data' => $webhookData['customer']]);
                throw new \Exception('Falha ao criar ou atualizar cliente.');
            }

            if (strpos($client->type, '3') !== false) {
                $data = [
                    'nome' => $client->name,
                    'dataAtual' => now()->format('d/m/Y')
                ];
                $pdf = Pdf::loadView('meu_pdf', $data);

                $pdfPath = 'certificados/certificado_' . time() . '.pdf';
                Storage::disk('public')->put($pdfPath, $pdf->output());

                Journey::create([
                    'client_id' => $client->id,
                    'certificate' => $pdfPath
                ]);

                Log::info('Certificado gerado e jornada criada com sucesso.', [
                    'client_id' => $client->id,
                    'certificate' => $pdfPath
                ]);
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
