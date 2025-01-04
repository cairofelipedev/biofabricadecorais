<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\RestorationActivity;
use Illuminate\Support\Facades\Auth;

class RestorationActivityController extends Controller
{
    /**
     * Retorna todas as atividades do usuário autenticado.
     *
     * @return \Illuminate\Http\JsonResponse
     */
    public function index()
    {
        $activities = RestorationActivity::where('user_id', Auth::id())->get();
        return response()->json($activities);
    }

    /**
     * Armazena uma nova atividade.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\JsonResponse
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'category_id'   => 'required|exists:restoration_activity_categories,id',
            'description'   => 'required|min:10|max:500',
            'start_date'    => 'required|date|before_or_equal:end_date',
            'end_date'      => 'nullable|date|after_or_equal:start_date',
            'geolocation'   => 'required|max:255',
            'images.*'      => 'nullable|image|max:2048', // 2MB por imagem
        ]);

        $validated['user_id'] = Auth::id();

        if ($request->hasFile('images')) {
            $validated['images'] = json_encode(array_map(function ($image) {
                return $image->store('images', 'public');
            }, $request->file('images')));
        }

        $activity = RestorationActivity::create($validated);

        return response()->json($activity, 201);
    }

    /**
     * Retorna os detalhes de uma atividade específica.
     *
     * @param  \App\Models\RestorationActivity  $restorationActivity
     * @return \Illuminate\Http\JsonResponse
     */
    public function show(RestorationActivity $restorationActivity)
    {
        if ($restorationActivity->user_id !== Auth::id()) {
            return response()->json(['message' => 'Acesso negado.'], 403);
        }

        return response()->json($restorationActivity);
    }

    /**
     * Atualiza uma atividade específica.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \App\Models\RestorationActivity  $restorationActivity
     * @return \Illuminate\Http\JsonResponse
     */
    public function update(Request $request, RestorationActivity $restorationActivity)
    {
        if ($restorationActivity->user_id !== Auth::id()) {
            return response()->json(['message' => 'Acesso negado.'], 403);
        }

        $validated = $request->validate([
            'category_id'   => 'required|exists:restoration_activity_categories,id',
            'description'   => 'required|min:10|max:500',
            'start_date'    => 'required|date|before_or_equal:end_date',
            'end_date'      => 'nullable|date|after_or_equal:start_date',
            'geolocation'   => 'required|max:255',
            'images.*'      => 'nullable|image|max:2048', // 2MB por imagem
        ]);

        if ($request->hasFile('images')) {
            $validated['images'] = json_encode(array_map(function ($image) {
                return $image->store('images', 'public');
            }, $request->file('images')));
        }

        $restorationActivity->update($validated);

        return response()->json($restorationActivity);
    }

    /**
     * Remove uma atividade específica.
     *
     * @param  \App\Models\RestorationActivity  $restorationActivity
     * @return \Illuminate\Http\JsonResponse
     */
    public function destroy(RestorationActivity $restorationActivity)
    {
        if ($restorationActivity->user_id !== Auth::id()) {
            return response()->json(['message' => 'Acesso negado.'], 403);
        }

        $restorationActivity->delete();

        return response()->json(['message' => 'Atividade excluída com sucesso.']);
    }
}
