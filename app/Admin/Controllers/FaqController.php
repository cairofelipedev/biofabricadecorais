<?php

namespace App\Admin\Controllers;

use App\Models\Faq;
use OpenAdmin\Admin\Controllers\AdminController;
use OpenAdmin\Admin\Form;
use OpenAdmin\Admin\Grid;
use OpenAdmin\Admin\Show;

class FaqController extends AdminController
{
    /**
     * Title for current resource.
     *
     * @var string
     */
    protected $title = 'Perguntas e Respostas';

    /**
     * Make a grid builder.
     *
     * @return Grid
     */
    protected function grid()
    {
        $grid = new Grid(new Faq());

        $grid->column('id', 'ID')->sortable();
        $grid->column('question', 'Pergunta');
        $grid->column('answer', 'Resposta');
        $grid->column('created_at', 'Criado em');
        $grid->column('updated_at', 'Atualizado em');

        return $grid;
    }

    // Função para renderizar o formulário (Form)
    protected function form()
    {
        $form = new Form(new Faq());

        $form->text('question', 'Pergunta')->required();
        $form->textarea('answer', 'Resposta')->required();

        return $form;
    }

    // Função para exibir detalhes (Show)
    protected function detail($id)
    {
        $show = new Show(Faq::findOrFail($id));

        $show->field('id', 'ID');
        $show->field('question', 'Pergunta');
        $show->field('answer', 'Resposta');
        $show->field('created_at', 'Criado em');
        $show->field('updated_at', 'Atualizado em');

        return $show;
    }
}
