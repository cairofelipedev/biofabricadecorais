<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Product;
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
        return $this->model->find($id);
    }

    public function getProduct($id)
    {
        return Inertia::render('Loja/Product/Show', [
            'id' => $id,
        ]);
    }
    public function getAllProducts()
    {
        return $this->model->all();
    }
}
