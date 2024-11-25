<?php

namespace App\Admin\Controllers;

use OpenAdmin\Admin\Controllers\AdminController;
use OpenAdmin\Admin\Form;
use OpenAdmin\Admin\Grid;
use OpenAdmin\Admin\Show;
use App\Models\TechnoscientificContribution;

class TechnoscientificContributionController extends AdminController
{
    protected $title = 'Contribuições Tecnocientíficas';

    protected function grid()
    {
        $grid = new Grid(new TechnoscientificContribution);

        $grid->column('id', __('ID'))->sortable();
        $grid->column('name', 'Nome'); // Nova coluna 'name' no grid
        $grid->column('category', 'Categoria');
        $grid->column('artwork', 'Arte')->image();
        $grid->column('mini_description', 'Descrição');
        $grid->column('external_link', 'Link')->link();
        $grid->column('publish', 'Publicado')->switch();
        $grid->column('created_at', __('Criado em'))->display(function ($value) {
            return \Carbon\Carbon::parse($value)->format('d/m/Y H:i:s');
        });

        return $grid;
    }

    protected function detail($id)
    {
        $show = new Show(TechnoscientificContribution::findOrFail($id));

        $show->field('id', __('ID'));
        $show->field('name', 'Nome'); // Nova coluna 'name' no detalhe
        $show->field('category', 'Categoria');
        $show->field('artwork', 'Arte')->image();
        $show->field('mini_description', 'Descrição');
        $show->field('external_link', 'Link');
        $show->field('publish', 'Publicado');
        $show->field('created_at', __('Criado em'))->as(function ($value) {
            return \Carbon\Carbon::parse($value)->format('d/m/Y H:i:s');
        });

        return $show;
    }

    protected function form()
    {
        $form = new Form(new TechnoscientificContribution);

        $form->display('id', __('ID'));
        $form->text('name', 'Nome')->rules('required|min:3|max:100'); // Campo 'name' adicionado
        $form->text('category', 'Categoria')->rules('required');
        $form->image('artwork', 'Arte')->uniqueName()->removable();
        $form->textarea('mini_description', 'Descrição')->rules('required');
        $form->url('external_link', 'Link')->rules('required');
        $form->switch('publish', 'Publicado')->default(false);

        return $form;
    }
}
