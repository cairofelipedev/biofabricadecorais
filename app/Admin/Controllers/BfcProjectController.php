<?php

namespace App\Admin\Controllers;

use OpenAdmin\Admin\Controllers\AdminController;
use OpenAdmin\Admin\Form;
use OpenAdmin\Admin\Grid;
use OpenAdmin\Admin\Show;
use App\Models\BfcProject;
use App\Models\Partner;

class BfcProjectController extends AdminController
{
    protected $title = 'Projetos BFC';

    protected function grid()
    {
        $grid = new Grid(new BfcProject);

        $grid->column('id', __('ID'))->sortable();
        $grid->column('name', 'Nome');
        $grid->column('partner_id', 'Parceiro')->display(function ($value) {
            return optional(Partner::find($value))->name;
        });
        $grid->column('year', 'Ano')->sortable();
        $grid->column('created_at', __('Criado em'))->display(function ($value) {
            return \Carbon\Carbon::parse($value)->format('d/m/Y H:i:s');
        });

        return $grid;
    }

    protected function detail($id)
    {
        $show = new Show(BfcProject::findOrFail($id));

        $show->field('id', __('ID'));
        $show->field('name', 'Nome');
        $show->field('partner_id', 'Parceiro')->as(function ($value) {
            return optional(Partner::find($value))->name;
        });
        $show->field('year', 'Ano');
        $show->field('created_at', __('Criado em'))->as(function ($value) {
            return \Carbon\Carbon::parse($value)->format('d/m/Y H:i:s');
        });

        return $show;
    }

    protected function form()
    {
        $form = new Form(new BfcProject);

        $form->display('id', __('ID'));
        $form->text('name', 'Nome')->rules('required|min:3|max:255');
        $form->select('partner_id', 'Parceiro')->options(Partner::all()->pluck('name', 'id'))->rules('required');
        $form->text('year', 'Ano')->rules('required|min:4|max:255'); // Agora aceita string até 255 caracteres

        return $form;
    }
}
