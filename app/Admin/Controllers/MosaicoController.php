<?php

namespace App\Admin\Controllers;

use OpenAdmin\Admin\Controllers\AdminController;
use OpenAdmin\Admin\Form;
use OpenAdmin\Admin\Grid;
use OpenAdmin\Admin\Show;
use App\Models\Mosaico;

class MosaicoController extends AdminController
{
    protected $title = 'Mosaico';

    protected function grid()
    {
        $grid = new Grid(new Mosaico);

        $grid->column('id', __('ID'))->sortable();
        $grid->column('text', 'Texto');
        $grid->column('image', 'Imagem')->image();
        $grid->column('link', 'Link')->link(); // Alterado de href para link
        $grid->column('publish', 'Publicado')->switch();
        $grid->column('created_at', __('Criado em'))->display(function ($value) {
            return \Carbon\Carbon::parse($value)->format('d/m/Y H:i:s');
        });

        return $grid;
    }

    protected function detail($id)
    {
        $show = new Show(Mosaico::findOrFail($id));

        $show->field('id', __('ID'));
        $show->field('text', 'Texto');
        $show->field('image', 'Imagem')->image();
        $show->field('link', 'Link'); // Alterado de href para link
        $show->field('publish', 'Publicado');
        $show->field('created_at', __('Criado em'))->as(function ($value) {
            return \Carbon\Carbon::parse($value)->format('d/m/Y H:i:s');
        });

        return $show;
    }

    protected function form()
    {
        $form = new Form(new Mosaico);

        $form->display('id', __('ID'));
        $form->text('text', 'Texto')->rules('required|min:3|max:255');
        $form->image('image', 'Imagem')->uniqueName()->removable();
        $form->url('link', 'Link')->rules('required|url'); // Alterado de href para link
        $form->switch('publish', 'Publicado')->default(false);

        return $form;
    }
}
