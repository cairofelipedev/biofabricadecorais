<?php

namespace App\Admin\Controllers;

use OpenAdmin\Admin\Controllers\AdminController;
use OpenAdmin\Admin\Form;
use OpenAdmin\Admin\Grid;
use OpenAdmin\Admin\Show;
use App\Models\MktBook;

class MktBookController extends AdminController
{
    protected $title = 'Cadernos';

    protected function grid()
    {
        $grid = new Grid(new MktBook);

        $grid->column('id', __('ID'))->sortable();
        $grid->column('name', 'Nome');
        $grid->column('category', 'Categoria');
        $grid->column('description', 'Descrição')->limit(50); // Exibe até 50 caracteres
        $grid->column('type', 'Tipo');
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
        $show = new Show(MktBook::findOrFail($id));

        $show->field('id', __('ID'));
        $show->field('name', 'Nome');
        $show->field('category', 'Categoria');
        $show->field('description', 'Descrição');
        $show->field('type', 'Tipo');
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
        $form = new Form(new MktBook);

        $form->display('id', __('ID'));
        $form->text('name', 'Nome')->rules('required');
        $form->text('category', 'Categoria')->rules('required');
        $form->textarea('description', 'Descrição')->rules('nullable|max:500');
        $form->select('type', 'Tipo')->options([
            'lote' => 'Lote',
            'mista' => 'Mista',
            'sobdemanda' => 'Sob Demanda',
            'periodica' => 'Periódica',
        ])->rules('required');

        return $form;
    }
}
