<?php

namespace App\Admin\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Client;
use App\Models\Contact;
use App\Models\Payment;
use App\Models\Project;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;
use OpenAdmin\Admin\Layout\Content;
use OpenAdmin\Admin\Layout\Row;

class HomeController extends Controller
{
    public function index(Content $content)
    {
        // Obtenha os dados necessários para os gráficos
        $clientTypeCounts = $this->getClientTypeCounts();
        $contactCounts = $this->getContactCounts();
        $dailyPayments = $this->getDailyPayments();
        $contactCounts2 = $this->getContactCounts();
        $projectCounts = $this->getProjectCounts();
        return $content
            ->title('Dashboard')
            ->description('Visão Geral')
            ->row(function (Row $row) use ($clientTypeCounts, $contactCounts, $dailyPayments, $contactCounts2,$projectCounts) {
                // Gráfico de tipos de clientes
                $row->column(4, view('admin.charts.clients', compact('clientTypeCounts')));

                // Gráfico de tipos de contatos
                $row->column(4, view('admin.charts.contacts', compact('contactCounts')));

                // Gráfico de pagamentos diários
                $row->column(4, view('admin.charts.payments', compact('dailyPayments')));

                $row->column(4, view('admin.charts.contacts_donut', compact('contactCounts2')));

                $row->column(4, view('admin.charts.projects', compact('projectCounts'))); // Novo gráfico de projetos
            });
    }

    protected function getClientTypeCounts()
    {
        $clientTypeCounts = Client::select(
            DB::raw('SUM(CASE WHEN type = 1 THEN 1 ELSE 0 END) AS bioturista'),
            DB::raw('SUM(CASE WHEN type = 3 THEN 1 ELSE 0 END) AS biotutor')
        )->first();

        return [
            'Bioturista' => (int) $clientTypeCounts->bioturista,
            'Biotutor' => (int) $clientTypeCounts->biotutor,
        ];
    }

    protected function getContactCounts()
    {
        return Contact::select(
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
            ->pluck('count', 'type_name');
    }

    protected function getDailyPayments()
    {
        return Payment::select(
            DB::raw('DATE(created_at) as date'),
            DB::raw('SUM(value) / 100 as total')
        )
            ->groupBy('date')
            ->orderBy('date', 'asc')
            ->get()
            ->map(function ($payment) {
                return [
                    'date' => Carbon::parse($payment->date)->format('Y-m-d'),
                    'total' => number_format($payment->total, 2, '.', ''),
                ];
            });
    }

    protected function getProjectCounts()
    {
        return Project::select(
            DB::raw('
                CASE 
                    WHEN segment = "Ong\'s" THEN "Ong\'s"
                    WHEN segment = "Fundações e afins" THEN "Fundações e afins"
                    WHEN segment = "Serviços" THEN "Serviços"
                    WHEN segment = "Bens de Capital" THEN "Bens de Capital"
                    ELSE "Outro"
                END AS segment_name
            '),
            DB::raw('COUNT(*) as count')
        )
            ->groupBy('segment_name')
            ->pluck('count', 'segment_name');
    }
}
