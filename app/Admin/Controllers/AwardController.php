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
        $grid->column('art', 'Arte')->image();
        $grid->column('description', 'Descrição');
        $grid->column('link', 'Link')->link();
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
        $show->field('art', 'Arte')->image();
        $show->field('description', 'Descrição');
        $show->field('link', 'Link');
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
        $form->image('art', 'Arte')->uniqueName()->removable();
        $form->textarea('description', 'Descrição')->rules('required');
        $form->url('link', 'Link')->rules('required');
        $form->switch('publish', 'Publicado')->default(false);

        return $form;
    }
}
