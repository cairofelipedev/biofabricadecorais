<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\RestorationActivity;
use Illuminate\Support\Facades\Auth;

class RestorationActivityController extends Controller
{

    public function index()
    {
        $activities = RestorationActivity::with(['category', 'subcategory']) // Adiciona 'subcategory' ao relacionamento
            ->where('user_id', Auth::id())
            ->orderBy('created_at', 'desc') // Ordena pela data de criação em ordem decrescente
            ->get();

        return response()->json($activities);
    }

    public function store(Request $request)
    {
        $data = $request->all();

        if ($request->hasFile('images')) {
            $images = is_array($request->file('images'))
                ? $request->file('images')
                : [$request->file('images')];

            $data['images'] = json_encode(array_map(function ($image) {
                return $image->store('images', 'public');
            }, $images));
        }

        $activity = RestorationActivity::create($data);

        return response()->json($activity, 201);
    }

    // public function show(RestorationActivity $restorationActivity)
    // {
    //     if ($restorationActivity->user_id !== Auth::id()) {
    //         return response()->json(['message' => 'Acesso negado.'], 403);
    //     }

    //     return response()->json($restorationActivity);
    // }

    public function show($id)
    {
        // Buscar a atividade pelo ID
        $activity = RestorationActivity::findOrFail($id);

        // Verifica se o campo images não é vazio e faz a conversão
        if ($activity->images) {
            $activity->images = json_decode($activity->images, true);
        }

        // Retorna a atividade encontrada
        return response()->json($activity);
    }

    public function update(Request $request, $id)
    {
        // Buscar a atividade pelo ID
        $activity = RestorationActivity::findOrFail($id);

        // Recuperar todos os dados enviados pela requisição
        $data = $request->all();

        // Verificar e processar as imagens, caso existam
        if ($request->hasFile('images')) {
            $images = is_array($request->file('images'))
                ? $request->file('images')
                : [$request->file('images')];

            // Armazenar as imagens e adicionar os caminhos ao campo 'images'
            $data['images'] = json_encode(array_map(function ($image) {
                return $image->store('images', 'public');
            }, $images));
        }

        // Atualiza a atividade com os dados recebidos
        $activity->update($data);

        // Retorna a atividade atualizada
        return response()->json($activity);
    }

    public function destroy(RestorationActivity $restorationActivity)
    {
        if ($restorationActivity->user_id !== Auth::id()) {
            return response()->json(['message' => 'Acesso negado.'], 403);
        }

        $restorationActivity->delete();

        return response()->json(['message' => 'Atividade excluída com sucesso.']);
    }
}
