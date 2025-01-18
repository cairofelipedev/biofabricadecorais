<?php

namespace App\Admin\Controllers;

use OpenAdmin\Admin\Controllers\AdminController;
use OpenAdmin\Admin\Form;
use OpenAdmin\Admin\Grid;
use OpenAdmin\Admin\Show;
use App\Models\ChannelsCategory;

class ChannelsCategoryController extends AdminController
{
    protected $title = 'Categorias de Canais';

    protected function grid()
    {
        $grid = new Grid(new ChannelsCategory);

        $grid->column('id', 'ID')->sortable();
        $grid->column('name', 'Nome da Categoria');
        $grid->column('created_at', 'Criado em')->display(function ($value) {
            return \Carbon\Carbon::parse($value)->format('d/m/Y H:i:s');
        });
        $grid->column('updated_at', 'Atualizado em')->display(function ($value) {
            return \Carbon\Carbon::parse($value)->format('d/m/Y H:i:s');
        });

        return $grid;
    }

    protected function form()
    {
        $form = new Form(new ChannelsCategory);

        $form->text('name', 'Nome')->rules('required|min:3|max:100');

        return $form;
    }

    protected function detail($id)
    {
        $show = new Show(ChannelsCategory::findOrFail($id));

        $show->field('id', 'ID');
        $show->field('name', 'Nome');
        $show->field('created_at', 'Criado em')->as(function ($value) {
            return \Carbon\Carbon::parse($value)->format('d/m/Y H:i:s');
        });
        $show->field('updated_at', 'Atualizado em')->as(function ($value) {
            return \Carbon\Carbon::parse($value)->format('d/m/Y H:i:s');
        });

        return $show;
    }
}
