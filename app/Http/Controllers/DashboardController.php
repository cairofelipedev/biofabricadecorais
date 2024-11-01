<?php

namespace App\Http\Controllers;

use App\Models\Client;
use App\Models\Contact;
use App\Models\Payment;
use Carbon\Carbon;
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

        $contactCounts = Contact::select(
            DB::raw('
                CASE 
                    WHEN type = "pf" THEN "Pessoa Física"
                    WHEN type = "pj" THEN "Pessoa Jurídica"
                    WHEN type = "biojornalista" THEN "Biojornalista"
                    WHEN type = "biovoluntario" THEN "Biovoluntário"
                    WHEN type = "biosimpatizante" THEN "Biosimpatizante"
                    ELSE "Outro"
                END AS type_name
            '),
            DB::raw('COUNT(*) as count')
        )
            ->groupBy('type_name')
            ->pluck('count', 'type_name'); // Array associativo com tipo e contagem


        $dailyPayments = Payment::select(
            DB::raw('DATE(created_at) as date'),
            DB::raw('SUM(value) / 100 as total') // Dividir o valor por 100
        )
            ->groupBy('date')
            ->orderBy('date', 'asc')
            ->get()
            ->map(function ($payment) {
                return [
                    'date' => Carbon::parse($payment->date)->format('Y-m-d'),
                    'total' => number_format($payment->total, 2, '.', ''), // Formatar para duas casas decimais
                ];
            });

        // Retorne apenas typeCounts e contactCounts
        $data = [
            'typeCounts' => $clientTypeCountsArray,
            'contactCounts' => $contactCounts,
            'dailyPayments' => $dailyPayments
        ];

        return Inertia::render('Dashboard', $data);
    }
}
