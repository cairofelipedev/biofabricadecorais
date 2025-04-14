<?php

namespace App\Jobs;

use Illuminate\Bus\Queueable;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;

class ProcessarEventoSeguro implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    protected $payload;
    protected $cartId;

    public function __construct(array $payload, int $cartId)
    {
        $this->payload = $payload;
        $this->cartId = $cartId;
    }

    public function handle()
    {
        try {
            $response = Http::timeout(120)->post(route('criar-evento'), $this->payload);

            Log::info('Evento criado com sucesso.', [
                'cart_id' => $this->cartId,
                'resposta' => $response->json()
            ]);
        } catch (\Exception $e) {
            Log::error('Erro ao criar evento.', [
                'cart_id' => $this->cartId,
                'erro' => $e->getMessage()
            ]);
        }
    }
}
