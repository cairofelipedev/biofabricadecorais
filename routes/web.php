<?php

use App\Http\Controllers\BlogController;
use App\Http\Controllers\ClientController;
use App\Http\Controllers\BookingController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| contains the "web" middleware group. Now create something great!
|
*/

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::prefix('dashboard')->group(function () {
    Route::get('/', [DashboardController::class, 'index'])
        ->middleware(['auth', 'verified']) // Adicione o middleware 'role:admin' aqui
        ->name('dashboard');
});

Route::middleware('auth')->group(function () {
    Route::get('/perfil', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/perfil', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/perfil', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

Route::get('/adote', function () {
    return Inertia::render('AdoptCoral');
});

Route::get('/loja', function () {
    return Inertia::render('Shop');
});

Route::get('/galeria', function () {
    return Inertia::render('Galeria');
});

Route::get('/faq', function () {
    return Inertia::render('Faq');
});

Route::get('/contato', function () {
    return Inertia::render('Contact');
});

// Route::get('/loja/produto/{id}', [ProductController::class, 'getProduct']);
Route::get('/loja/produto/{slug}', [ProductController::class, 'productHome']);

Route::get('/pagamento', [BookingController::class, 'payment']);

Route::get('/turismoregenerativo', function () {
    return Inertia::render('Experiences/Experiences');
});

Route::get('/quem-somos', function () {
    return Inertia::render('About/Index');
});

Route::get('/obrigado', function () {
    return Inertia::render('Obrigado');
});

Route::get('/parceiros', function () {
    return Inertia::render('Partnerships/Partnerships');
});

Route::get('/projetos', function () {
    return Inertia::render('Projetos');
});

Route::get('/premios', function () {
    return Inertia::render('Premios');
});

Route::get('/imprensa', function () {
    return Inertia::render('Imprensa');
});

Route::get('/trabalhe-conosco', function () {
    return Inertia::render('Trabalhe');
});

Route::get('/politicas-de-privacidade', function () {
    return Inertia::render('Politicas');
});

Route::get('/agendas-emergentes-e-politicas-publicas', function () {
    return Inertia::render('Agendas');
});

Route::get('/produtos', function () {
    return Inertia::render('Produtos');
});

Route::get('/bfc-e-voce', function () {
    return Inertia::render('BfcYou');
});

Route::get('/educa-bio', function () {
    return Inertia::render('EducaBio');
});

Route::get('/galeria', function () {
    return Inertia::render('Galeria');
});

Route::get('/blog', function () {
    return Inertia::render('Blog/BlogPage');
});

Route::get('/post/{slug}', [BlogController::class, 'showPost']);


Route::middleware(['auth', 'check.role:parceiro'])->group(function () {
    Route::get('/clientes', [ClientController::class, 'index'])->name('clientes');
});

require __DIR__ . '/auth.php';
