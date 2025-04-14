<?php

namespace App\Http\Controllers;

use App\Models\Payment;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use App\Services\PagamentoService;

class PaymentController extends Controller
{
    protected $pagamentoService;

    public function __construct(PagamentoService $pagamentoService)
    {
        $this->pagamentoService = $pagamentoService;
    }

    public function confirmarPagamento(Request $request)
    {
        $webhookData = $request->all();
        Log::info('Webhook recebido: ', $webhookData);

        if (!isset($webhookData['id']) || !isset($webhookData['charges'])) {
            Log::warning('Webhook ignorado: estrutura não reconhecida.', $webhookData);
            return response()->json(['message' => 'Estrutura inválida'], 200);
        }

        $orderId = $webhookData['id'];
        $webhookStatus = $webhookData['charges'][0]['status'];

        // Busca o pagamento atual no banco
        $payment = Payment::where('order_id', $orderId)->first();

        // Se o pagamento já está PAID, não faz mais nada
        if ($payment && $payment->status === 'PAID') {
            Log::info('Pagamento já está PAID. Ignorando processamento.', [
                'order_id' => $orderId
            ]);
            return response()->json(['status' => 'ignored'], 200);
        }

        // Atualiza ou cria o status do pagamento
        if ($payment) {
            $payment->status = $webhookStatus;
            $payment->save();
        } else {
            Payment::create([
                'order_id' => $orderId,
                'status' => $webhookStatus
            ]);
        }

        // Agora sim: só roda o processamento se o webhook status for PAID
        if ($webhookStatus === 'PAID') {
            $this->pagamentoService->processar($webhookData);
        }

        return response()->json(['status' => 'success'], 200);
    }
}
