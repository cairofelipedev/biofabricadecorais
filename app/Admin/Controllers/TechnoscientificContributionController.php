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
        $grid->column('category', 'Categoria');
        $grid->column('name', 'Nome');
        $grid->column('artwork', 'Arte')->image();
        $grid->column('institution', 'Instituição');
        $grid->column('mini_description', 'Descrição')->limit(50);
        $grid->column('date', 'Data')->display(function ($value) {
            return \Carbon\Carbon::parse($value)->format('d/m/Y');
        });
        $grid->column('external_link', 'Link')->link();
        $grid->column('authors', 'Autores')->limit(30);
        $grid->column('partners', 'Parceiros')->limit(30);
        $grid->column('projects', 'Projetos')->limit(30);
        $grid->column('publish', 'Publicado')->switch();
        $grid->column('created_at', 'Criado em')->display(function ($value) {
            return \Carbon\Carbon::parse($value)->format('d/m/Y H:i:s');
        });

        return $grid;
    }

    protected function detail($id)
    {
        $show = new Show(TechnoscientificContribution::findOrFail($id));

        $show->field('id', 'ID');
        $show->field('category', 'Categoria');
        $show->field('name', 'Nome');
        $show->field('artwork', 'Arte')->image();
        $show->field('institution', 'Instituição');
        $show->field('mini_description', 'Descrição');
        $show->field('date', 'Data')->as(function ($value) {
            return \Carbon\Carbon::parse($value)->format('d/m/Y');
        });
        $show->field('external_link', 'Link');
        $show->field('authors', 'Autores');
        $show->field('partners', 'Parceiros');
        $show->field('projects', 'Projetos');
        $show->field('publish', 'Publicado');
        $show->field('created_at', 'Criado em')->as(function ($value) {
            return \Carbon\Carbon::parse($value)->format('d/m/Y H:i:s');
        });

        return $show;
    }

    protected function form()
    {
        $form = new Form(new TechnoscientificContribution);

        $form->display('id', __('ID'));
        $form->text('category', 'Categoria')->rules('required');
        $form->text('name', 'Nome')->rules('required|min:3|max:255');
        $form->image('artwork', 'Arte')->uniqueName()->removable();
        $form->text('institution', 'Instituição')->rules('required');
        $form->textarea('mini_description', 'Descrição')->rules('required');
        $form->date('date', 'Data')->rules('required');
        $form->url('external_link', 'Link')->rules('nullable');
        $form->textarea('authors', 'Autores')->rules('required');
        $form->textarea('partners', 'Parceiros')->rules('required');
        $form->textarea('projects', 'Projetos')->rules('required');
        $form->switch('publish', 'Publicado')->default(false);

        return $form;
    }
}
