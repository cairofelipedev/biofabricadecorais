<?php

namespace App\Admin\Controllers;

use OpenAdmin\Admin\Controllers\AdminController;
use OpenAdmin\Admin\Form;
use OpenAdmin\Admin\Grid;
use OpenAdmin\Admin\Show;
use App\Models\Cargo;

class CargoController extends AdminController
{
    protected $title = 'Cargos';

    protected function grid()
    {
        $grid = new Grid(new Cargo);

        $grid->column('id', 'ID')->sortable();
        $grid->column('nome', 'Nome')->sortable();
        $grid->column('created_at', 'Criado em')->display(fn($value) => date('d/m/Y H:i:s', strtotime($value)));
        $grid->column('updated_at', 'Atualizado em')->display(fn($value) => date('d/m/Y H:i:s', strtotime($value)));

        return $grid;
    }

    protected function form()
    {
        $form = new Form(new Cargo);

        $form->text('nome', 'Nome')->rules('required|max:255');

        return $form;
    }

    protected function detail($id)
    {
        $show = new Show(Cargo::findOrFail($id));

        $show->field('id', 'ID');
        $show->field('nome', 'Nome');
        $show->field('created_at', 'Criado em')->as(fn($value) => date('d/m/Y H:i:s', strtotime($value)));
        $show->field('updated_at', 'Atualizado em')->as(fn($value) => date('d/m/Y H:i:s', strtotime($value)));

        return $show;
    }
}
