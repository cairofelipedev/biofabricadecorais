<?php

namespace App\Http\Controllers;

use App\Models\Client;
use App\Models\Contact;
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

    public function convertToClient($id)
    {
        $contact = Contact::find($id);

        if (!$contact) {
            return response()->json(['success' => false, 'message' => 'Contato não encontrado.'], 404);
        }

        // Verifica se já existe um cliente com o mesmo email
        $existingClient = Client::where('email', $contact->email)->first();

        if (!$existingClient) {
            // Cria o cliente com status "pre"
            $client = Client::create([
                'name' => $contact->name,
                'email' => $contact->email,
                'whatsapp' => $contact->whatsapp,
                'status' => 'pre',
                'type' => '4'
            ]);

            // Atualiza o status do contato para "pre"
            $contact->update(['status' => 'pre']);

            return response()->json([
                'success' => true,
                'message' => 'Contato convertido para cliente com sucesso.',
                'client' => $client,
            ], 201);
        }

        return response()->json(['success' => false, 'message' => 'Cliente já existente.'], 409);
    }
}
