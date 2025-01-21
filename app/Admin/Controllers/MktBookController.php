<?php

namespace App\Admin\Controllers;

use OpenAdmin\Admin\Controllers\AdminController;
use OpenAdmin\Admin\Form;
use OpenAdmin\Admin\Grid;
use OpenAdmin\Admin\Show;
use App\Models\MktPublic;
use App\Models\PublicCategory;
use App\Models\PublicSubcategory;

class MktPublicController extends AdminController
{
    protected $title = 'Públicos';

    protected function grid()
    {
        $grid = new Grid(new MktPublic);

        $grid->column('id', __('ID'))->sortable();
        $grid->column('name', 'Nome');
        $grid->column('category.name', 'Categoria'); // Exibe o nome da categoria
        $grid->column('subcategory.name', 'Subcategoria'); // Exibe o nome da subcategoria
        $grid->column('definition', 'Definição')->limit(50); // Limita a exibição a 50 caracteres
        $grid->column('created_at', __('Criado em'))->display(function ($value) {
            return \Carbon\Carbon::parse($value)->format('d/m/Y H:i:s');
        });
        $grid->column('updated_at', __('Atualizado em'))->display(function ($value) {
            return \Carbon\Carbon::parse($value)->format('d/m/Y H:i:s');
        });

        return $grid;
    }

    protected function detail($id)
    {
        $show = new Show(MktPublic::findOrFail($id));

        $show->field('id', __('ID'));
        $show->field('name', 'Nome');
        $show->field('category.name', 'Categoria');
        $show->field('subcategory.name', 'Subcategoria');
        $show->field('definition', 'Definição');
        $show->field('created_at', __('Criado em'))->as(function ($value) {
            return \Carbon\Carbon::parse($value)->format('d/m/Y H:i:s');
        });
        $show->field('updated_at', __('Atualizado em'))->as(function ($value) {
            return \Carbon\Carbon::parse($value)->format('d/m/Y H:i:s');
        });

        return $show;
    }

    protected function form()
    {
        $form = new Form(new MktPublic);

        $form->display('id', __('ID'));
        $form->text('name', 'Nome')->rules('required');
        $form->select('id_category', 'Categoria')
            ->options(PublicCategory::pluck('name', 'id'))
            ->rules('required');
        $form->select('id_subcategory', 'Subcategoria')
            ->options(PublicSubcategory::pluck('name', 'id'))
            ->rules('required');
        $form->textarea('definition', 'Definição')->rules('nullable|max:500'); // Campo de texto para definição com limite de 500 caracteres

        return $form;
    }
}
