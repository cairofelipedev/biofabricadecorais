<?php

namespace App\Http\Controllers;

use App\Models\Gallery;
use Illuminate\Http\Request;

class GalleryController extends Controller
{
    public function index()
    {
        // Recupera todas as galerias
        $galleries = Gallery::all();

        // Retorna como resposta JSON
        return response()->json($galleries);
    }
}
