<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Carts;
use App\Models\CartsItems;
use App\Services\CarrinhoService;

class CartsController extends Controller
{

    protected $carrinhoService;

    public function __construct()
    {
        $this->carrinhoService = new CarrinhoService();
    }

    public function addItem(Request $request)
    {
        $cart = $this->getCart($request);

        // Verifique se o item já existe no carrinho
        $cartItem = CartsItems::where('cart_id', $cart->id)
            ->where('product_id', $request->product_id)
            ->first();

        if ($cartItem) {
            // Se o item já existe, apenas incrementa a quantidade
            $cartItem->quantity += 1;
            $cartItem->save();
        } else {
            // Cria um novo item no carrinho
            $cartItem = CartsItems::create([
                'cart_id' => $cart->id,
                'product_id' => $request->product_id,
                'quantity' => $request->quantity,
            ]);
        }  // Verifique se o item já existe no carrinho

        return response()->json(['message' => 'Item adicionado ao carrinho', 'item' => $cartItem]);
    }

    public function removeItem(Request $request)
    {
        $cart = $this->getCart($request);

        $cartItem = CartsItems::where('cart_id', $cart->id)->where('product_id', $request->product_id)->first();

        if ($cartItem) {
            $cartItem->delete();
            return response()->json(['message' => 'Item removed from cart']);
        }

        return response()->json(['message' => 'Item not found in cart'], 404);
    }

    public function consultarCart(Request $request)
    {
        $cart = $this->getCart($request);
        return response()->json([
            'cart_id' => $cart->id, // Retorna o ID do carrinho
            'items' => $cart->items, // Retorna os itens do carrinho
            'total_value' => $cart->total_value, // Retorna o valor total do carrinho
        ]);
    }

    private function getCart(Request $request)
    {
        return $this->carrinhoService->getCart($request);


        // if ($request->user()) {
        //     // Associado ao usuário logado
        //     $cart = Carts::firstOrCreate(['user_id' => $request->user()->id, 'isActive' => 1]);
        // } else {
        //     // Associado à sessão
        //     $session_id = $request->session()->getId();
        //     $cart = Carts::firstOrCreate(['session_id' => $session_id, 'isActive' => 1]);
        // }
        // return $cart;
    }
}
