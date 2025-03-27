<?php

namespace App\Admin\Controllers;

use OpenAdmin\Admin\Controllers\AdminController;
use OpenAdmin\Admin\Form;
use OpenAdmin\Admin\Grid;
use OpenAdmin\Admin\Show;
use App\Models\Gallery;

class GalleryController extends AdminController
{
    protected $title = 'Galeria de Fotos';

    protected function grid()
    {
        $grid = new Grid(new Gallery);

        $grid->column('id', __('ID'))->sortable();
        $grid->column('name', 'Nome');
        $grid->column('link', 'Link')->link();
        $grid->column('partner', 'Parceiro');
        $grid->column('project', 'Projeto');
        $grid->column('location', 'Local');
        $grid->column('image', 'Imagem')->image();
        $grid->column('created_at', __('Criado em'))->display(function ($value) {
            return \Carbon\Carbon::parse($value)->format('d/m/Y H:i:s');
        });

        return $grid;
    }

    protected function detail($id)
    {
        $show = new Show(Gallery::findOrFail($id));

        $show->field('id', __('ID'));
        $show->field('name', 'Nome');
        $show->field('link', 'Link');
        $show->field('partner', 'Parceiro');
        $show->field('project', 'Projeto');
        $show->field('location', 'Local');
        $show->field('image', 'Imagem')->image();
        $show->field('created_at', __('Criado em'))->as(function ($value) {
            return \Carbon\Carbon::parse($value)->format('d/m/Y H:i:s');
        });

        return $show;
    }

    protected function form()
    {
        $form = new Form(new Gallery);

        $form->display('id', __('ID'));
        $form->text('name', 'Nome')->rules('required|min:3|max:100');
        $form->url('link', 'Link')->rules('nullable|url');
        $form->text('partner', 'Parceiro')->rules('nullable|max:100');
        $form->text('project', 'Projeto')->rules('nullable|max:100');
        $form->text('location', 'Local')->rules('nullable|max:255');
        $form->image('image', 'Imagem')->uniqueName()->removable();

        return $form;
    }
}
