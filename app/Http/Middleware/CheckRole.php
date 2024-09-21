<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class CheckRole
{
    /**
     * Handle an incoming request.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \Closure  $next
     * @param  mixed  ...$roles
     * @return mixed
     */
    public function handle(Request $request, Closure $next, ...$roles)
    {
        $user = Auth::user();

        if (!in_array($user->role, $roles)) {
            // Retornar uma resposta de erro ou redirecionar o usuário
            if ($request->user() && $request->user()->role == 'user') {
                return redirect()->route('dashboard');
            } else {
                return redirect('/');
            }
        }

        return $next($request);
    }
}
