<?php

namespace App\Http\Controllers;

use App\Models\Payment;
use DateTime;
use Illuminate\Http\Request;

use Illuminate\Support\Facades\Log;

class PaymentController extends Controller
{   
    public function confirmarPagamento(Request $request)
    {
        Log::info('Webhook recebido: ', $request->all()); 
        
        $pagamento = Payment::where('order_id', $request->id)->firstOrFail();
        if ($request['charges'][0]['status'] == 'PAID') {
            $date = new DateTime($request['charges'][0]['paid_at']);
            $formattedDate = $date->format('Y-m-d H:i:s');
            $pagamento->data_pagamento = $formattedDate;
            $pagamento->status = 'PA';
            $pagamento->update();
        }
        return response()->json([]);
    }
}
