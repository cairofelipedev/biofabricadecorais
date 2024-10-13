<?php

namespace App\Services;

use Illuminate\Http\Request;
use App\Models\Carts;

class CarrinhoService
{
    public function getCart(Request $request)
    {
        if ($request->user()) {
            // Busca o carrinho ativo do usuário logado
            $cart = Carts::where('user_id', $request->user()->id)->where('isActive', 1)->first();

            if (!$cart) {
                // Desativa todos os carrinhos anteriores (se houver)
                Carts::where('user_id', $request->user()->id)->update(['isActive' => 0]);

                // Regenera a sessão para o usuário logado (apenas por garantia, mesmo sendo logado)
                $request->session()->regenerate();

                // Cria um novo carrinho para o usuário
                $cart = Carts::create([
                    'user_id' => $request->user()->id,
                    'isActive' => 1,
                    'session_id' => $request->session()->getId() // Usa o novo session_id
                ]);
            }
        } else {
            // Para carrinhos de sessão
            $session_id = $request->session()->getId();
            $cart = Carts::where('session_id', $session_id)->where('isActive', 1)->first();

            if (!$cart) {
                // Desativa todos os carrinhos de sessão anteriores
                Carts::where('session_id', $session_id)->update(['isActive' => 0]);

                // Regenera a sessão (cria um novo session_id)
                $request->session()->regenerate();
                $newSessionId = $request->session()->getId();

                // Cria um novo carrinho para a sessão com o novo session_id
                $cart = Carts::create([
                    'session_id' => $newSessionId,
                    'isActive' => 1
                ]);
            }
        }

        return $cart;
    }
}
