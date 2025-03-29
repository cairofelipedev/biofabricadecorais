<?php

namespace App\Admin\Controllers;

use App\Models\Faq;
use OpenAdmin\Admin\Controllers\AdminController;
use OpenAdmin\Admin\Form;
use OpenAdmin\Admin\Grid;
use OpenAdmin\Admin\Show;

class FaqController extends AdminController
{
    protected $title = 'Perguntas e Respostas';

    protected function grid()
    {
        $grid = new Grid(new Faq());

        $grid->column('id', 'ID')->sortable();
        $grid->column('category', 'Categoria'); // Novo campo
        $grid->column('subcategory', 'Subcategoria'); // Novo campo
        $grid->column('question', 'Dúvida');
        $grid->column('answer', 'Resposta')->limit(50);
        $grid->column('responsible', 'Responsável'); // Novo campo
        $grid->column('date', 'Data')->sortable(); // Novo campo
        $grid->column('publish', 'Publicado')->switch(); // Novo campo
        $grid->column('created_at', 'Criado em')->display(function ($value) {
            return \Carbon\Carbon::parse($value)->format('d/m/Y H:i:s');
        });

        return $grid;
    }

    protected function detail($id)
    {
        $show = new Show(Faq::findOrFail($id));

        $show->field('id', 'ID');
        $show->field('category', 'Categoria'); // Novo campo
        $show->field('subcategory', 'Subcategoria'); // Novo campo
        $show->field('question', 'Dúvida');
        $show->field('answer', 'Resposta');
        $show->field('responsible', 'Responsável'); // Novo campo
        $show->field('date', 'Data'); // Novo campo
        $show->field('publish', 'Publicado'); // Novo campo
        $show->field('created_at', 'Criado em')->as(function ($value) {
            return \Carbon\Carbon::parse($value)->format('d/m/Y H:i:s');
        });

        return $show;
    }

    protected function form()
    {
        $form = new Form(new Faq());

        $form->text('category', 'Categoria')->rules('required'); // Novo campo
        $form->text('subcategory', 'Subcategoria')->rules('nullable'); // Novo campo
        $form->text('question', 'Dúvida')->rules('required');
        $form->textarea('answer', 'Resposta')->rules('required');
        $form->text('responsible', 'Responsável')->rules('required'); // Novo campo
        $form->date('date', 'Data')->rules('required'); // Novo campo
        $form->switch('publish', 'Publicado')->default(false); // Novo campo

        return $form;
    }
}
