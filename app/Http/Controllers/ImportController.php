<?php

namespace App\Http\Controllers;

use App\Models\Contact;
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
}
