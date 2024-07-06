<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;

class LogRequests
{
    /**
     * Handle an incoming request.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \Closure  $next
     * @return mixed
     */
    public function handle(Request $request, Closure $next)
    {
        $response = $next($request);

        $user = Auth::user();

        DB::table('http_logs')->insert([
            'method' => $request->method(),
            'url' => $request->fullUrl(),
            'headers' => json_encode($request->headers->all()),
            'body' => $request->getContent(),
            'response_status' => $response->getStatusCode(),
            'response_body' => $response->getContent(),
            'user_id' => $user ? $user->id : null,
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        return $response;
    }
}
