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
        $grid->column('category.name', 'Categoria');
        $grid->column('subcategory.name', 'Subcategoria');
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
        $form->textarea('definicao', 'Definição')->rules('nullable|max:500'); // Adicione aqui o campo "definicao"

        return $form;
    }
}
