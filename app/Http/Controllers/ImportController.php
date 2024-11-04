<?php

namespace App\Http\Controllers;

use App\Models\Contact;
use App\Models\Project;
use Illuminate\Http\Request;
use Carbon\Carbon;

class ImportController extends Controller
{
    public function import(Request $request)
    {
        $request->validate([
            'file' => 'required|mimes:xlsx,xls',
        ]);

        $file = $request->file('file');

        $excelData = \PhpOffice\PhpSpreadsheet\IOFactory::load($file)->getActiveSheet()->toArray();

        // Inserir os novos dados
        foreach ($excelData as $index => $row) {
            // Ignorar a primeira linha (caso seja o cabeçalho)
            if ($index === 0) continue;

            $atributteData = [
                'origin'       => $row[0] ?? null,
                'channels'     => $row[1] ?? null,
                'responsible'  => $row[2] ?? null,
                'name'         => $row[4] ?? null,
                'description'  => $row[5] ?? null,
                'job'          => $row[6] ?? null,
                'uf'           => $row[7] ?? null,
                'whatsapp'     => $row[8] ?? null,
                'email'        => $row[9] ?? null,
                'instagram'    => $row[10] ?? null,
                'business'     => $row[11] ?? null,
                'website'      => $row[12] ?? null,
                'type'         => $row[13] ?? null, // Novo campo type
                'created_at'   => now(), // Padrão para agora
                'updated_at'   => now()
            ];

            // Verificar se a data existe e não está vazia
            // if (!empty($row[3])) {
            //     try {
            //         $atributteData['created_at'] = Carbon::createFromFormat('d/m/Y', $row[3]);
            //     } catch (\Exception $e) {
            //         // Caso a conversão falhe, mantenha a data atual
            //         // Você pode registrar o erro se necessário
            //         // Log::error('Data inválida: ' . $row[3]);
            //     }
            // }

            Contact::create($atributteData);
        }

        return response()->json(['message' => 'Contatos imported successfully.'], 200);
    }

    public function importProjects(Request $request)
    {
        // Validação do arquivo
        $request->validate([
            'file' => 'required|mimes:xlsx,xls',
        ]);

        // Carregar o arquivo Excel
        $file = $request->file('file');
        $excelData = \PhpOffice\PhpSpreadsheet\IOFactory::load($file)->getActiveSheet()->toArray();

        // $fundingValue = isset($row[6]) ? $row[6] : null;
        // $funding = is_numeric($fundingValue) ? (float) $fundingValue : null; // Converte para float ou define como null

        // Inserir os novos dados
        foreach ($excelData as $index => $row) {
            // Ignorar a primeira linha (caso seja o cabeçalho)
            if ($index === 0) continue;

            $projectData = [
                'funder'       => $row[0] ?? null,
                'segment'      => $row[1] ?? null,
                'channels'     => $row[2] ?? null,
                'responsible'  => $row[3] ?? null,
                'hyperlink'    => $row[4] ?? null,
                'announcement'  => $row[5] ?? null,
                'funding'      => $row[6] ?? null,
                'calls'        => $row[7] ?? null,
                'benefits'     => $row[8] ?? null,
                'deadline'     => now(),
                'focus'        => $row[10] ?? null,
                'difficulty'   => $row[11] ?? null,
                'location'     => $row[12] ?? null,
                'contact'      => $row[13] ?? null,
                'description'  => $row[14] ?? null,
                'created_at'   => now(),
                'updated_at'   => now()
            ];

            // Tentar converter a data de deadline
            if (!empty($row[9])) {
                try {
                    $projectData['deadline'] = Carbon::createFromFormat('d/m/Y', $row[9]);
                } catch (\Exception $e) {
                    // Se a data não puder ser parseada, define a data atual como padrão
                    $projectData['deadline'] = now();
                }
            }

            Project::create($projectData);
        }

        return response()->json(['message' => 'Projects imported successfully.'], 200);
    }
}
