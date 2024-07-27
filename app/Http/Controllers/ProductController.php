<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Product;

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
}
