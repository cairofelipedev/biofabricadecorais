<?php

namespace App\Http\Controllers;

use App\Models\TouristInsurance;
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
            'participantes' => array_map(function ($participante) {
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

    public function salvarSeguros(Request $request)
    {
        try {
            $validated = $request->validate([
                'cart_id' => 'required|exists:carts,id',
                'nomeEvento' => 'required|string',
                'dataInicio' => 'required|date',
                'horaInicio' => 'required',
                'localEvento' => 'required|string',
                'descricao' => 'nullable|string',
                'participantes' => 'required|array',
                'participantes.*.dados.nome' => 'required|string',
                'participantes.*.dados.cpf' => 'required|string',
                // outras validações
            ]);

            foreach ($validated['participantes'] as $participante) {
                TouristInsurance::create([
                    'cart_id' => $validated['cart_id'],
                    'nome_evento' => $validated['nomeEvento'],
                    'data_inicio' => $validated['dataInicio'],
                    'hora_inicio' => $validated['horaInicio'],
                    'local_evento' => $validated['localEvento'],
                    'descricao' => $validated['descricao'] ?? null,
                    'numero_inscricao' => $participante['dados']['numeroInscricao'],
                    'nome' => $participante['dados']['nome'],
                    'cpf' => $participante['dados']['cpf'],
                    'data_nascimento' => $participante['dados']['dataNascimento'],
                    'email' => $participante['dados']['email'],
                    'telefone' => $participante['dados']['telefone'],
                    'estrangeiro' => $participante['dados']['estrangeiro'] ?? 'N',
                    'numero_passaporte' => $participante['dados']['numeroPassaporte'] ?? null,
                    'nacionalidade' => $participante['dados']['nacionalidade'] ?? null
                ]);
            }

            return response()->json(['success' => true, 'message' => 'Seguros salvos com sucesso!']);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Erro ao salvar seguros',
                'error' => $e->getMessage()
            ], 500);
        }
    }
}
