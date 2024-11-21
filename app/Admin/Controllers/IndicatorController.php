<?php

namespace App\Admin\Controllers;

use OpenAdmin\Admin\Controllers\AdminController;
use OpenAdmin\Admin\Form;
use OpenAdmin\Admin\Grid;
use OpenAdmin\Admin\Show;
use App\Models\Indicator;

class IndicatorController extends AdminController
{
    protected $title = 'Indicadores';

    protected function grid()
    {
        $grid = new Grid(new Indicator);

        $grid->column('id', __('ID'))->sortable();
        $grid->column('name', 'Nome');
        $grid->column('pictogram', 'Pictograma')->image();
        $grid->column('value', 'Valor');
        $grid->column('publish', 'Publicado')->switch();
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
        $show = new Show(Indicator::findOrFail($id));

        $show->field('id', __('ID'));
        $show->field('name', 'Nome');
        $show->field('pictogram', 'Pictograma')->image();
        $show->field('value', 'Valor');
        $show->field('publish', 'Publicado');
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
        $form = new Form(new Indicator);

        $form->display('id', __('ID'));
        $form->text('name', 'Nome')->rules('required|min:3|max:100');
        $form->image('pictogram', 'Pictograma')->uniqueName()->removable();
        $form->text('value', 'Valor')->rules('required');
        $form->switch('publish', 'Publicado')->default(false);

        return $form;
    }
}
