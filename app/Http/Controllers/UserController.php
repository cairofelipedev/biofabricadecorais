<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;

use Illuminate\Auth\Events\Registered;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rules;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Auth;

class UserController extends Controller
{
    private static function getCurrentUser(){
        {
            // Verifica se há um usuário autenticado
            $usuario = Auth::user(); 
            return $usuario;
        }
    }

    private static function getObjectOr404(int $id){
        $user = User::getById(self::getCurrentUser(), $id);
        if (is_null($user)) {
            abort(response(["message" => "Usuário não encontrado"], 404));
        }
        return $user;
    }
    
    public function index()
    {
        return User::getUsers(self::getCurrentUser())->get();
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'string', 'email', 'max:255', 'unique:' . User::class],
            'password' => ['required', 'confirmed', Rules\Password::defaults()],
        ]);
        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation errors',
                'errors' => $validator->errors(),
            ], 422);
        }

        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'is_active' => false,
        ]);

        event(new Registered($user));

        return $user;
    }

    /**
     * Display the specified resource.
     */
    public function show(int $id)
    {
        $user = $this->getObjectOr404($id);
        return $user;
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $user = $this->getObjectOr404($id);
        $validator = Validator::make($request->all(), [
            'name' => ['string', 'max:255'],
            'email' => ['string', 'email', 'max:255', 'unique:' . User::class],
            'password' => ['confirmed', Rules\Password::defaults()],
        ]);
        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation errors',
                'errors' => $validator->errors(),
            ], 422);
        };
        $new_post = $request->all();
        if (!is_null($new_post['password'])) {
            $new_post['password'] = Hash::make($new_post['password']);
        }
        $user->update($new_post);
        return $user;
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(int $id)
    {
        $user = $this->getObjectOr404($id);
        $user->is_active = false;
        $user->save();
        return response(["message" => "Usuário deletado com sucesso."], 200);
    }
}
