<?php

namespace App\Admin\Controllers;

use OpenAdmin\Admin\Controllers\AdminController;
use OpenAdmin\Admin\Form;
use OpenAdmin\Admin\Grid;
use OpenAdmin\Admin\Show;
use App\Models\Partner;

class PartnerController extends AdminController
{
    protected $title = 'Parceiros';

    protected function grid()
    {
        $grid = new Grid(new Partner);

        $grid->column('id', __('ID'))->sortable();
        $grid->column('name', 'Nome');
        $grid->column('category', 'Categoria');
        $grid->column('logo', 'Logo')->image();
        $grid->column('certificate', 'Certificado')->image();
        $grid->column('mini_bio', 'Mini Bio');
        $grid->column('start_date', 'Início da Parceria')->display(function ($value) {
            return $value ? \Carbon\Carbon::parse($value)->format('d/m/Y') : 'Não informado';
        })->sortable();
        $grid->column('publish', 'Publicado')->switch();
        $grid->column('created_at', __('Criado em'))->display(function ($value) {
            return \Carbon\Carbon::parse($value)->format('d/m/Y H:i:s');
        });

        return $grid;
    }

    protected function detail($id)
    {
        $show = new Show(Partner::findOrFail($id));

        $show->field('id', __('ID'));
        $show->field('name', 'Nome');
        $show->field('category', 'Categoria');
        $show->field('logo', 'Logo')->image();
        $show->field('certificate', 'Certificado')->image();
        $show->field('mini_bio', 'Mini Bio');
        $show->field('start_date', 'Início da Parceria')->as(function ($value) {
            return $value ? \Carbon\Carbon::parse($value)->format('d/m/Y') : 'Não informado';
        });
        $show->field('publish', 'Publicado');
        $show->field('created_at', __('Criado em'))->as(function ($value) {
            return \Carbon\Carbon::parse($value)->format('d/m/Y H:i:s');
        });

        return $show;
    }

    protected function form()
    {
        $form = new Form(new Partner);

        $form->display('id', __('ID'));
        $form->text('name', 'Nome')->rules('required|min:3|max:100');
        $form->text('category', 'Categoria')->rules('required');
        $form->image('logo', 'Logo')->uniqueName()->removable();
        $form->image('certificate', 'Certificado')->uniqueName()->removable();
        $form->textarea('mini_bio', 'Mini Bio')->rules('required');
        $form->date('start_date', 'Início da Parceria')->rules('nullable|date');
        $form->multipleImage('photos', 'Fotos')->uniqueName()->removable();
        $form->switch('publish', 'Publicado')->default(false);

        return $form;
    }
}
