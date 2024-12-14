<?php

namespace App\Http\Controllers;

use App\Models\TechnoscientificContribution;
use Illuminate\Http\JsonResponse;

class TechnoscientificContributionController extends Controller
{
    public function index()
    {
        // Retorna apenas contribuições publicadas
        $contributions = TechnoscientificContribution::where('publish', true)->get();

        return response()->json($contributions);
    }
}
