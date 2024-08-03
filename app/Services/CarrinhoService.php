<?php

namespace App\Services;

use Illuminate\Http\Request;
use App\Models\Carts;

class CarrinhoService
{
    public function getCart(Request $request)
    {
        if ($request->user()) {
            // Associado ao usuário logado
            $cart = Carts::firstOrCreate(['user_id' => $request->user()->id, 'isActive' => 1]);
        } else {
            // Associado à sessão
            $session_id = $request->session()->getId();
            $cart = Carts::firstOrCreate(['session_id' => $session_id, 'isActive' => 1]);
        }
        return $cart;
    }
}
