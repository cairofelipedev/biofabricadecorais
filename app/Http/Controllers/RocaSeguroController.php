<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Services\RocaSeguroService;

class RocaSeguroController extends Controller
{
    public function criarEvento(Request $request)
    {
        // Estrutura os dados conforme o formato necessário
        $dadosEvento = [
            'dados' => [
                'nomeEvento' => $request->input('nomeEvento'),
                'dataInicio' => $request->input('dataInicio'),
                'horaInicio' => $request->input('horaInicio'),
                'dataFinal' => $request->input('dataFinal'),
                'localEvento' => $request->input('localEvento'),
                'descricao' => $request->input('descricao'),
            ],
            'participantes' => array_map(function($participante) {
                return [
                    'dados' => [
                        'numeroInscricao' => $participante['dados']['numeroInscricao'],
                        'nome' => $participante['dados']['nome'],
                        'cpf' => $participante['dados']['cpf'],
                        'dataNascimento' => $participante['dados']['dataNascimento'],
                        'email' => $participante['dados']['email'],
                        'telefone' => $participante['dados']['telefone'],
                        'estrangeiro' => $participante['dados']['estrangeiro'],
                        'numeroPassaporte' => $participante['dados']['numeroPassaporte'] ?? null,
                        'nacionalidade' => $participante['dados']['nacionalidade'] ?? null,
                    ]
                ];
            }, $request->input('participantes', []))
        ];

        try {
            $rocaSeguroService = new RocaSeguroService();

            $response = $rocaSeguroService->criarEvento($dadosEvento);

            return response()->json($response, 200);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }
}
