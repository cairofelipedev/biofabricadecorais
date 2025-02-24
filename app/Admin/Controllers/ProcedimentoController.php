<?php

namespace App\Admin\Controllers;

use OpenAdmin\Admin\Controllers\AdminController;
use OpenAdmin\Admin\Form;
use OpenAdmin\Admin\Grid;
use OpenAdmin\Admin\Show;
use App\Models\Procedimento;
use App\Models\Cargo;

class ProcedimentoController extends AdminController
{
    protected $title = 'Procedimentos';

    protected function grid()
    {
        $grid = new Grid(new Procedimento);

        $grid->column('id', 'ID')->sortable();
        $grid->column('nome', 'Nome')->sortable();
        $grid->column('objetivo', 'Objetivo')->limit(50);
        $grid->column('aplicabilidade', 'Aplicabilidade')->limit(50);
        $grid->column('created_at', 'Criado em')->display(fn($value) => date('d/m/Y H:i:s', strtotime($value)));
        $grid->column('updated_at', 'Atualizado em')->display(fn($value) => date('d/m/Y H:i:s', strtotime($value)));

        return $grid;
    }

    protected function form()
    {
        $form = new Form(new Procedimento);

        $form->text('nome', 'Nome')->rules('required|max:255');
        $form->textarea('atividades', 'Atividades')->rules('required');
        $form->textarea('objetivo', 'Objetivo')->rules('required');
        $form->textarea('aplicabilidade', 'Aplicabilidade')->rules('required');
        $form->multipleSelect('cargos', 'Cargos')
            ->options(Cargo::all()->pluck('nome', 'id'))
            ->rules('required');

        return $form;
    }

    protected function detail($id)
    {
        $show = new Show(Procedimento::findOrFail($id));

        $show->field('id', 'ID');
        $show->field('nome', 'Nome');
        $show->field('atividades', 'Atividades');
        $show->field('objetivo', 'Objetivo');
        $show->field('aplicabilidade', 'Aplicabilidade');
        $show->field('created_at', 'Criado em')->as(fn($value) => date('d/m/Y H:i:s', strtotime($value)));
        $show->field('updated_at', 'Atualizado em')->as(fn($value) => date('d/m/Y H:i:s', strtotime($value)));

        return $show;
    }
}
