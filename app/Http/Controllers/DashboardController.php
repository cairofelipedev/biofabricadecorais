<?php

namespace App\Http\Controllers;

use App\Models\Client;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index(Request $request)
    {
        $filters = $request->all();

        // Contagem de clientes por tipo: Bioturista (type = 1) e Biotutor (type = 3)
        $clientTypeCounts = Client::select(
            DB::raw('SUM(CASE WHEN type = 1 THEN 1 ELSE 0 END) AS bioturista'),
            DB::raw('SUM(CASE WHEN type = 3 THEN 1 ELSE 0 END) AS biotutor')
        )->first();

        // Converte os resultados em um array para facilitar o uso no front-end
        $clientTypeCountsArray = [
            'Bioturista' => (int)$clientTypeCounts->bioturista,
            'Biotutor' => (int)$clientTypeCounts->biotutor,
        ];

        // Formatação dos dados para o retorno
        $data = [
            'typeCounts' => $clientTypeCountsArray,
            // Outras contagens e dados, conforme a necessidade
        ];

        return Inertia::render('Dashboard', $data);
    }
}
