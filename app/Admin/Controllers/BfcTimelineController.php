<?php

namespace App\Admin\Controllers;

use OpenAdmin\Admin\Controllers\AdminController;
use OpenAdmin\Admin\Form;
use OpenAdmin\Admin\Grid;
use OpenAdmin\Admin\Show;
use App\Models\BfcTimeline;

class BfcTimelineController extends AdminController
{
    protected $title = 'Linha do Tempo BFC';

    protected function grid()
    {
        $grid = new Grid(new BfcTimeline);

        $grid->column('id', __('ID'))->sortable();
        $grid->column('name', 'Nome'); // Nova coluna 'name' no grid
        $grid->column('artwork', 'Arte')->image(); // 'art' atualizado para 'artwork'
        $grid->column('mini_description', 'Mini Descrição'); // 'description' atualizado para 'mini_description'
        $grid->column('publish', 'Publicado')->switch();
        $grid->column('created_at', __('Criado em'))->display(function ($value) {
            return \Carbon\Carbon::parse($value)->format('d/m/Y H:i:s');
        });

        return $grid;
    }

    protected function detail($id)
    {
        $show = new Show(BfcTimeline::findOrFail($id));

        $show->field('id', __('ID'));
        $show->field('name', 'Nome'); // Nova coluna 'name' no detalhe
        $show->field('artwork', 'Arte')->image(); // 'art' atualizado para 'artwork'
        $show->field('mini_description', 'Mini Descrição'); // 'description' atualizado para 'mini_description'
        $show->field('publish', 'Publicado');
        $show->field('created_at', __('Criado em'))->as(function ($value) {
            return \Carbon\Carbon::parse($value)->format('d/m/Y H:i:s');
        });

        return $show;
    }

    protected function form()
    {
        $form = new Form(new BfcTimeline);

        $form->display('id', __('ID'));
        $form->text('name', 'Nome')->rules('required|min:3|max:150'); // Campo 'name' adicionado
        $form->image('artwork', 'Arte')->uniqueName()->removable(); // 'art' atualizado para 'artwork'
        $form->textarea('mini_description', 'Mini Descrição')->rules('required'); // 'description' atualizado para 'mini_description'
        $form->switch('publish', 'Publicado')->default(false);

        return $form;
    }
}
