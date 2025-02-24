<?php

namespace App\Admin\Controllers;

use OpenAdmin\Admin\Controllers\AdminController;
use OpenAdmin\Admin\Form;
use OpenAdmin\Admin\Grid;
use OpenAdmin\Admin\Show;
use App\Models\Indicador;

class IndicadorController extends AdminController
{
    protected $title = 'Indicadores';

    protected function grid()
    {
        $grid = new Grid(new Indicador);

        $grid->column('id', 'ID')->sortable();
        $grid->column('nome', 'Nome')->sortable();
        $grid->column('descricao', 'Descrição')->limit(50);
        $grid->column('lote', 'Lote')->sortable();
        $grid->column('created_at', 'Criado em')->display(fn($value) => date('d/m/Y H:i:s', strtotime($value)));
        $grid->column('updated_at', 'Atualizado em')->display(fn($value) => date('d/m/Y H:i:s', strtotime($value)));

        return $grid;
    }

    protected function form()
    {
        $form = new Form(new Indicador);

        $form->text('nome', 'Nome')->rules('required|max:255');
        $form->textarea('descricao', 'Descrição')->rules('required');
        $form->text('lote', 'Lote')->rules('required|max:255');
        $form->multipleImage('imagens', 'Imagens')
            ->uniqueName()
            ->removable()
            ->downloadable()
            ->help('Tamanho máximo: 2MB por imagem');

        return $form;
    }

    protected function detail($id)
    {
        $show = new Show(Indicador::findOrFail($id));

        $show->field('id', 'ID');
        $show->field('nome', 'Nome');
        $show->field('descricao', 'Descrição');
        $show->field('lote', 'Lote');
        $show->field('imagens', 'Imagens')->image();
        $show->field('created_at', 'Criado em')->as(fn($value) => date('d/m/Y H:i:s', strtotime($value)));
        $show->field('updated_at', 'Atualizado em')->as(fn($value) => date('d/m/Y H:i:s', strtotime($value)));

        return $show;
    }
}
