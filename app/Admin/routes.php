<?php

use Illuminate\Routing\Router;
use Illuminate\Support\Facades\Route;
use OpenAdmin\Admin\Facades\Admin;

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
    $router->resource('faqs', 'FaqController');
    $router->resource('jornadas', 'JourneyController');
    $router->resource('projetos', 'ProjectController');
});
