<?php

namespace App\Admin\Controllers;

use OpenAdmin\Admin\Controllers\AdminController;
use OpenAdmin\Admin\Form;
use OpenAdmin\Admin\Grid;
use OpenAdmin\Admin\Show;
use App\Models\BfcReport;

class BfcReportController extends AdminController
{
    protected $title = 'Reportagens BFC';

    protected function grid()
    {
        $grid = new Grid(new BfcReport);

        $grid->column('id', __('ID'))->sortable();
        $grid->column('name', 'Nome');
        $grid->column('artwork', 'Arte')->image();
        $grid->column('mini_description', 'Mini Descrição')->limit(50);
        $grid->column('original_link', 'Link Original')->link();
        $grid->column('publish', 'Publicado')->switch();
        $grid->column('created_at', __('Criado em'))->display(function ($value) {
            return \Carbon\Carbon::parse($value)->format('d/m/Y H:i:s');
        });

        return $grid;
    }

    protected function detail($id)
    {
        $show = new Show(BfcReport::findOrFail($id));

        $show->field('id', __('ID'));
        $show->field('name', 'Nome');
        $show->field('artwork', 'Arte')->image();
        $show->field('mini_description', 'Mini Descrição');
        $show->field('original_link', 'Link Original');
        $show->field('publish', 'Publicado');
        $show->field('created_at', __('Criado em'))->as(function ($value) {
            return \Carbon\Carbon::parse($value)->format('d/m/Y H:i:s');
        });

        return $show;
    }

    protected function form()
    {
        $form = new Form(new BfcReport);

        $form->display('id', __('ID'));
        $form->text('name', 'Nome')->rules('required|min:3|max:100');
        $form->image('artwork', 'Arte')->uniqueName()->removable();
        $form->textarea('mini_description', 'Mini Descrição')->rules('required|max:255');
        $form->url('original_link', 'Link Original')->rules('required|url');
        $form->switch('publish', 'Publicado')->default(false);

        return $form;
    }
}
