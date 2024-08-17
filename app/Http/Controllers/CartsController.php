<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
USE App\Models\Carts;
USE App\Models\CartsItems;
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
        
        $cartItem = CartsItems::create([
            'cart_id' => $cart->id,
            'product_id' => $request->product_id,
            'quantity' => $request->quantity,
        ]);
        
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

    public function consultarCart(Request $request){
        $cart = $this->getCart($request);
        return response()->json($cart->items);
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
