<?php

namespace App\Admin\Controllers;

use App\Models\PostCategory;
use OpenAdmin\Admin\Controllers\AdminController;
use OpenAdmin\Admin\Form;
use OpenAdmin\Admin\Grid;
use OpenAdmin\Admin\Show;

class MktPostCategoryController extends AdminController
{
    protected $title = 'Categorias de Postagens';

    protected function grid()
    {
        $grid = new Grid(new PostCategory);

        $grid->column('id', __('ID'))->sortable();
        $grid->column('name', 'Nome')->sortable();
        $grid->column('created_at', 'Criado em')->display(function ($value) {
            return \Carbon\Carbon::parse($value)->format('d/m/Y H:i:s');
        });
        $grid->column('updated_at', 'Atualizado em')->display(function ($value) {
            return \Carbon\Carbon::parse($value)->format('d/m/Y H:i:s');
        });

        return $grid;
    }

    protected function detail($id)
    {
        $show = new Show(PostCategory::findOrFail($id));

        $show->field('id', __('ID'));
        $show->field('name', 'Nome');
        $show->field('created_at', __('Criado em'));
        $show->field('updated_at', __('Atualizado em'));

        return $show;
    }

    protected function form()
    {
        $form = new Form(new PostCategory);

        $form->display('id', __('ID'));
        $form->text('name', 'Nome')->rules('required|min:3');
        $form->display('created_at', __('Criado em'));
        $form->display('updated_at', __('Atualizado em'));

        return $form;
    }
}
