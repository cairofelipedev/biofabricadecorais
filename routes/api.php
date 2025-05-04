<?php

use App\Http\Controllers\BannerController;
use App\Http\Controllers\BlogController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\UserController;
use App\Http\Controllers\BookingController;
use App\Http\Controllers\CartsController;
use App\Http\Controllers\ContactController;
use App\Http\Controllers\GalleryController;
use App\Http\Controllers\ImportController;
use App\Http\Controllers\MailgunController;
use App\Http\Controllers\PaymentController;
use App\Http\Controllers\PdfController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\RestorationActivityCategoryController;
use App\Http\Controllers\RestorationActivityController;
use App\Http\Controllers\RocaSeguroController;
use App\Http\Controllers\TechnoscientificContributionController;
use Sabberworm\CSS\Property\Import;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/

Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});
Route::resource('/users', UserController::class)->middleware('auth.basic');
Route::resource('/bookings', BookingController::class);
Route::post('/bookings/pagar/', [BookingController::class, 'pagar']);
Route::post('/confirmar-pagamento', [PaymentController::class, 'confirmarPagamento']);
Route::post('/cart/add', [CartsController::class, 'addItem']);
Route::get('/cart', [CartsController::class, 'consultarCart']);
Route::post('/cart/remove', [CartsController::class, 'removeItem']);
Route::post('/public-keys', [BookingController::class, 'gerarChavePublica']);

Route::post('/criar-evento', [RocaSeguroController::class, 'criarEvento'])->name('criar-evento');

Route::get('/consultar-pagamento/{chargeId}', [BookingController::class, 'consultarPagamento']);

Route::controller(ProductController::class)->prefix('produtos')->group(function () {
    Route::get('/', 'getAllProducts');
    Route::get('/loja', 'getProdutosLoja');
    Route::get('/adocao', 'getProdutosAdocao');
    Route::get('/reserva', 'getProdutosReserva');
    Route::get('/loja/{id}', [ProductController::class, 'getProdutoById']);
});

Route::get('/gerar-pdf/{nome}', [PdfController::class, 'gerarPdf']);

Route::get('/enviar-pdf/{nome}/{numeroWhatsapp}', [PdfController::class, 'enviarPdfViaWhatsApp']);

Route::resource('contacts', ContactController::class);

Route::post('/import-contacts', [ImportController::class, 'import'])->name('contacts.import');
Route::post('/import-projects', [ImportController::class, 'importProjects'])->name('contacts.importprojects');


Route::get('/send-mailgun-email', [MailgunController::class, 'sendMail'])->name('send-mailgun-email');

// Route::post('/send-mailgun-email', [MailgunController::class, 'sendMail'])->name('send-mailgun-email');
Route::get('/send-first-email', [MailgunController::class, 'sendFirstEmailWithAttachment'])->name('send-first-email');


Route::get('/send-email-bioturists', [MailgunController::class, 'sendEmailBiotourists'])->name('send-email-bioturists');

Route::get('imprensa', [TechnoscientificContributionController::class, 'index']);

Route::resource('/products', ProductController::class);

Route::resource('/restoration-activities', RestorationActivityController::class);

Route::get('/restoration-activity-categories', [RestorationActivityCategoryController::class, 'index']);

Route::get('/restoration-activity-subcategories/{categoryId}', [RestorationActivityCategoryController::class, 'subcategories']);

Route::get('convert-to-client/{type}/{id}', [ContactController::class, 'convertToClient'])->name('contacts.convert-to-client');

Route::get('/galleries', [GalleryController::class, 'index']);

Route::get('/blog', [BlogController::class, 'index']);
Route::get('/blog/{slug}', [BlogController::class, 'show']);

Route::post('/salvar-seguro', [RocaSeguroController::class, 'salvarSeguros']);

Route::get('/banners', [BannerController::class, 'index']);
