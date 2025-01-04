<?php

namespace App\Http\Controllers;

use App\Models\RestorationActivityCategory;
use Illuminate\Http\Request;

class RestorationActivityCategoryController extends Controller
{
    public function index()
    {
        $categories = RestorationActivityCategory::all();
        return response()->json($categories);
    }
}
