<?php

namespace App\Admin\Controllers;

use OpenAdmin\Admin\Controllers\AdminController;
use OpenAdmin\Admin\Form;
use OpenAdmin\Admin\Grid;
use OpenAdmin\Admin\Show;
use App\Models\MainType;
use App\Models\Type;

class MainTypeController extends AdminController
{
    /**
     * Título do recurso.
     *
     * @var string
     */
    protected $title = 'Categorias';

    /**
     * Constrói o grid.
     *
     * @return Grid
     */
    protected function grid()
    {
        $grid = new Grid(new MainType);

        // Adiciona um botão no topo para acessar a rota admin/subcategorias
        $grid->tools(function (Grid\Tools $tools) {
            $tools->append('<a href="' . url('admin/subcategorias') . '" class="btn btn-default">Subcategorias</a>');
        });

        // Eager loading para carregar os tipos associados
        $grid->model()->with('types');

        $grid->column('id', __('ID'))->sortable();
        $grid->column('name', 'Nome da Categoria');

        $grid->column('created_at', 'Criado em')->display(function ($value) {
            return \Carbon\Carbon::parse($value)->format('d/m/Y H:i:s');
        });
        $grid->column('updated_at', 'Atualizado em')->display(function ($value) {
            return \Carbon\Carbon::parse($value)->format('d/m/Y H:i:s');
        });

        return $grid;
    }

    /**
     * Constrói o formulário.
     *
     * @return Form
     */
    protected function form()
    {
        $form = new Form(new MainType);

        $form->text('name', 'Nome da Categoria')->rules('required|min:3|max:100');

        return $form;
    }

    /**
     * Constrói a visão de detalhes.
     *
     * @param mixed $id
     * @return Show
     */
    protected function detail($id)
    {
        $show = new Show(MainType::findOrFail($id));

        $show->field('id', __('ID'));
        $show->field('name', 'Nome da Categoria');
        $show->field('created_at', __('Data de Criação'))->as(function ($value) {
            return \Carbon\Carbon::parse($value)->format('d/m/Y H:i:s');
        });
        $show->field('updated_at', __('Data de Atualização'))->as(function ($value) {
            return \Carbon\Carbon::parse($value)->format('d/m/Y H:i:s');
        });

        // Exibe os tipos associados
        $show->types('Tipos Associados', function ($types) {
            $types->resource('/admin/types'); // Configuração para gerenciar os tipos individualmente se necessário
            $types->id();
            $types->name('Nome do Tipo');
        });

        return $show;
    }
}
