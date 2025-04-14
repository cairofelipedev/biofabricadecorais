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

    $router->resource('reportagens', 'BfcReportController');
    $router->resource('indicadores', 'IndicatorController');
    $router->resource('parceiros', 'PartnerController');
    $router->resource('premios', 'AwardController');
    $router->resource('contribuicoes-tecnocientificas', 'TechnoscientificContributionController');
    $router->resource('blog', 'BlogController');
    $router->resource('linha-do-tempo', 'BfcTimelineController');
    $router->resource('bfc-projetos', 'BfcProjectController');

    $router->resource('email-jornada-biotutor', 'EmailTemplateController');


    $router->resource('subcategorias', 'TypeController');
    $router->resource('categorias', 'MainTypeController');
    $router->resource('materias-reportagens', 'BiojornalistasController');

    $router->resource('instituicoes-de-referencia', 'InstitutionController');

    $router->resource('restauracao-categorias', 'RestorationActivityCategoryController');
    $router->resource('restauracao-atividades', 'RestorationActivitySubcategoryController');
    $router->resource('restauracao-registro-atividades', 'RestorationActivityController');

    $router->resource('marketing-posts', 'MktPostController');
    $router->resource('publicos', 'MktPublicController');
    $router->resource('publicos-categorias', 'PublicCategoryController');
    $router->resource('publicos-subcategorias', 'PublicSubcategoryController');
    $router->resource('cadernos', 'MktBookController');
    $router->resource('kits', 'KitsController');

    $router->resource('canais', 'ChannelController');
    $router->resource('canais-categorias', 'ChannelCategoryController');
    $router->resource('canais-subcategorias', 'ChannelSubcategoryController');

    $router->resource('posts-categorias', 'MktPostCategoryController');
    $router->resource('banners', 'BannerController');
    $router->resource('mosaico', 'MosaicoController');

    $router->resource('funil-negociacao', 'PreClientController');

    $router->resource('cargos', 'CargoController');
    $router->resource('indicadores', 'IndicadorController');
    $router->resource('pops', 'ProcedimentoController');

    $router->resource('restauracao-entradas', 'RestorationActivityEntryTypeController');

    $router->resource('jornadas-biotutores', 'JourneyBiotouristController');

    $router->resource('galeria', 'GalleryController');
});
