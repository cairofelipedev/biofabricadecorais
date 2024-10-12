<?php

use Illuminate\Routing\Router;

Admin::routes();

Route::group([
    'prefix'        => config('admin.route.prefix'),
    'namespace'     => config('admin.route.namespace'),
    'middleware'    => config('admin.route.middleware'),
    'as'            => config('admin.route.prefix') . '.',
], function (Router $router) {

    $router->get('/', 'HomeController@index')->name('home');
    $router->resource('produtos', 'ProductController');
    $router->resource('calendario-reservas', 'ScheduleProductController');
    $router->resource('pagamentos', 'PagamentosController');
    $router->resource('clientes', 'ClientController');
    $router->resource('leads', 'ContactController');
    // Route::controller(ProductController::class)->group(function () {
    //     Route::get('/produtos/{option}/setForm/', 'setForm');
    // });
    // $router->get('/produtos/{option}/setForm/', 'ProductController@setForm')->name('produtos-set-form');

});
