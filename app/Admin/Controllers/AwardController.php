<?php

namespace App\Admin\Controllers;

use OpenAdmin\Admin\Controllers\AdminController;
use OpenAdmin\Admin\Form;
use OpenAdmin\Admin\Grid;
use OpenAdmin\Admin\Show;
use App\Models\Award;

class AwardController extends AdminController
{
    protected $title = 'Prêmios';

    protected function grid()
    {
        $grid = new Grid(new Award);

        $grid->column('id', __('ID'))->sortable();
        $grid->column('name', 'Nome');
        $grid->column('artwork', 'Arte')->image();
        $grid->column('institution', 'Instituição'); // Novo campo
        $grid->column('mini_description', 'Descrição');
        $grid->column('date', 'Data')->sortable(); // Novo campo
        $grid->column('original_link', 'Link')->link();
        $grid->column('publish', 'Publicado')->switch();
        $grid->column('created_at', __('Criado em'))->display(function ($value) {
            return \Carbon\Carbon::parse($value)->format('d/m/Y H:i:s');
        });

        return $grid;
    }

    protected function detail($id)
    {
        $show = new Show(Award::findOrFail($id));

        $show->field('id', __('ID'));
        $show->field('name', 'Nome');
        $show->field('artwork', 'Arte')->image();
        $show->field('institution', 'Instituição'); // Novo campo
        $show->field('mini_description', 'Descrição');
        $show->field('date', 'Data'); // Novo campo
        $show->field('original_link', 'Link');
        $show->field('publish', 'Publicado');
        $show->field('created_at', __('Criado em'))->as(function ($value) {
            return \Carbon\Carbon::parse($value)->format('d/m/Y H:i:s');
        });

        return $show;
    }

    protected function form()
    {
        $form = new Form(new Award);

        $form->display('id', __('ID'));
        $form->text('name', 'Nome')->rules('required|min:3|max:100');
        $form->image('artwork', 'Arte')->uniqueName()->removable();
        $form->text('institution', 'Instituição')->rules('required'); // Novo campo
        $form->textarea('mini_description', 'Descrição')->rules('required');
        $form->date('date', 'Data')->rules('required'); // Novo campo
        $form->url('original_link', 'Link')->rules('required');
        $form->switch('publish', 'Publicado')->default(false);

        return $form;
    }
}
