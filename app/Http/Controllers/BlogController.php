<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Blog;
use Illuminate\Http\Request;
use Inertia\Inertia;

class BlogController extends Controller
{
    /**
     * Lista os posts publicados
     */
    public function index()
    {
        $posts = Blog::all();

        return response()->json($posts);
    }

    /**
     * Exibe um post pelo slug.
     */
    public function show($slug)
    {
        $post = Blog::where('slug', $slug)
            ->where('publish', true)
            ->firstOrFail();

        return response()->json($post);
    }

    public function showPost($slug)
    {
        return Inertia::render('Blog/Show', [
            'slug' => $slug,
        ]);
    }
}
