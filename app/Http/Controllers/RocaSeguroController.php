<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Services\RocaSeguroService;

class RocaSeguroController extends Controller
{
    public function criarEvento(Request $request)
    {
        // Validação dos dados recebidos (pode ser ajustada conforme necessário)
        $dadosEvento = $request->validate([
            'nomeEvento' => 'required|string',
            'dataInicio' => 'required|date',
            'horaInicio' => 'required|string',
            'dataFinal' => 'required|date',
            'localEvento' => 'required|string',
            'descricao' => 'required|string',
        ]);

        $participantes = $request->validate([
            'participantes' => 'required|array',
            'participantes.*.dados.numeroInscricao' => 'required|string',
            'participantes.*.dados.nome' => 'required|string',
            'participantes.*.dados.cpf' => 'required|string',
            'participantes.*.dados.dataNascimento' => 'required|date',
            'participantes.*.dados.email' => 'required|email',
            'participantes.*.dados.telefone' => 'required|string',
            'participantes.*.dados.estrangeiro' => 'required|string',
            'participantes.*.dados.numeroPassaporte' => 'nullable|string',
            'participantes.*.dados.nacionalidade' => 'nullable|string',
        ]);

        try {
            // Instancia o serviço RocaSeguroService
            $rocaSeguroService = new RocaSeguroService();

            // Chama o método criarEvento passando os dados do evento e dos participantes
            $response = $rocaSeguroService->criarEvento($dadosEvento, $participantes);

            return response()->json($response, 200);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }
}
