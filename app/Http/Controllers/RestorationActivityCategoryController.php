<?php

namespace App\Http\Controllers;

use App\Models\RestorationActivityCategory;
use App\Models\RestorationActivitySubcategory;
use Illuminate\Http\Request;

class RestorationActivityCategoryController extends Controller
{
    public function index()
    {
        $categories = RestorationActivityCategory::all();
        return response()->json($categories);
    }

    public function subcategories($categoryId)
    {
        $subcategories = RestorationActivitySubcategory::where('category_id', $categoryId)->get();

        if ($subcategories->isEmpty()) {
            return response()->json(['message' => 'No subcategories found for this category.'], 404);
        }

        return response()->json($subcategories);
    }
}
