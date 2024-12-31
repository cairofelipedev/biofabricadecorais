<?php

namespace App\Http\Controllers;

use App\Models\Product;
use App\Models\ScheduleProduct;
use Illuminate\Support\Carbon;
use Inertia\Inertia;

class ProductController extends Controller
{
    public Product $model;

    public function __construct()
    {
        $this->model = new Product();
    }

    public function getProdutosLoja()
    {
        return $this->model->getProdutoByType(2);
    }

    public function getProdutosAdocao()
    {
        return $this->model->getProdutoByType(3);
    }

    public function getProdutosReserva()
    {
        return $this->model->getProdutoByType(1);
    }

    public function getProdutoById($id)
    {
        $produto = $this->model->find($id);

        if ($produto && $produto->type == 1) {
            $reservas = ScheduleProduct::where('product_id', $id)
                ->where('total_vacancies', '>', 0)
                ->get(['date', 'total_vacancies']);

            $reservasFormatadas = $reservas->map(function ($reserva) {
                return [
                    'date' => Carbon::parse($reserva->date)->format('d/m/Y H:i:s'),
                    'total_vacancies' => $reserva->total_vacancies,
                ];
            });

            $produto->reservas_disponiveis = $reservasFormatadas;
        }

        return $produto;
    }

    // public function getProduct($id)
    // {
    //     return Inertia::render('Loja/Product/Show', [
    //         'id' => $id,
    //     ]);
    // }

    public function getAllProducts()
    {
        return $this->model->all();
    }

    public function productHome($name)
    {
        return Inertia::render('Loja/Product/Show', [
            'productName' => $name,
        ]);
    }

    public function show(string $slug)
    {
        $product = Product::where('slug', $slug)->firstOrFail();
        return $product;
    }
}
