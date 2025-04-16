<?php

namespace App\Http\Controllers;

use App\Models\Client;
use App\Models\Contact;
use App\Models\Institution;
use Illuminate\Http\Request;

class ContactController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $contacts = Contact::all();
        return response()->json($contacts);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        // Return view if you are using a form to create a new contact
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $contact = Contact::create($request->all());
        return response()->json($contact, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(Contact $contact)
    {
        return response()->json($contact);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Contact $contact)
    {
        // Return view if you are using a form to edit an existing contact
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Contact $contact)
    {
        $contact->update($request->all());
        return response()->json($contact);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Contact $contact)
    {
        $contact->delete();
        return response()->json(null, 204);
    }

    public function convertToClient($type, $id)
    {
        if (!in_array($type, ['contact', 'institution'])) {
            return response()->json(['success' => false, 'message' => 'Tipo inválido.'], 400);
        }

        $entity = $type === 'contact' ? Contact::find($id) : Institution::find($id);

        if (!$entity) {
            return response()->json(['success' => false, 'message' => ucfirst($type) . ' não encontrado.'], 404);
        }

        // Verifica se já existe um cliente com o mesmo email
        $existingClient = Client::where('email', $entity->email)->first();

        if (!$existingClient) {
            $client = Client::create([
                'name' => $entity->name,
                'email' => $entity->email,
                // 'whatsapp' => $entity->whatsapp ?? null,
                'status' => 'pre',
                'type' => '4',
            ]);

            // Atualiza status, se for contato
            if ($type === 'contact') {
                $entity->update(['status' => 'pre']);
            }

            return response()->json([
                'success' => true,
                'message' => ucfirst($type) . ' convertido com sucesso.',
                'client' => $client,
            ], 201);
        }

        return response()->json(['success' => false, 'message' => 'Cliente já existente.'], 409);
    }
}
