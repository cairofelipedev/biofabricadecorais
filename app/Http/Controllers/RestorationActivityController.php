<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\RestorationActivity;
use Illuminate\Support\Facades\Auth;

class RestorationActivityController extends Controller
{

    public function index()
    {
        $activities = RestorationActivity::with('category') // Adiciona o relacionamento com 'category'
            ->where('user_id', Auth::id())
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

    public function show(RestorationActivity $restorationActivity)
    {
        if ($restorationActivity->user_id !== Auth::id()) {
            return response()->json(['message' => 'Acesso negado.'], 403);
        }

        return response()->json($restorationActivity);
    }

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

    public function destroy(RestorationActivity $restorationActivity)
    {
        if ($restorationActivity->user_id !== Auth::id()) {
            return response()->json(['message' => 'Acesso negado.'], 403);
        }

        $restorationActivity->delete();

        return response()->json(['message' => 'Atividade excluída com sucesso.']);
    }
}
