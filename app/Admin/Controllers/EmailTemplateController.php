<?php

namespace App\Admin\Controllers;

use App\Models\EmailTemplate;
use OpenAdmin\Admin\Controllers\AdminController;
use OpenAdmin\Admin\Form;
use OpenAdmin\Admin\Grid;
use OpenAdmin\Admin\Show;

class EmailTemplateController extends AdminController
{
    protected $title = 'Templates de E-mail';

    /**
     * Configura a exibição da grid.
     */
    protected function grid()
    {
        $grid = new Grid(new EmailTemplate());

        $grid->column('id', 'ID')->sortable();
        $grid->column('name', 'Nome do Template')->sortable();
        $grid->column('subject', 'Assunto');
        $grid->column('body', 'Corpo')->limit(50); // Limita o texto exibido na grid
        $grid->column('created_at', 'Criado em');
        $grid->column('updated_at', 'Atualizado em');

        return $grid;
    }

    /**
     * Configura o formulário de criação/edição.
     */
    protected function form()
    {
        $form = new Form(new EmailTemplate());

        $form->text('name', 'Nome do Template')
            ->required()
            ->rules('unique:email_templates,name');
        $form->text('subject', 'Assunto')
            ->required();
        $form->textarea('body', 'Corpo')
            ->required()
            ->rows(10); // Define altura do campo de texto

        return $form;
    }

    /**
     * Configura a exibição detalhada.
     */
    protected function detail($id)
    {
        $show = new Show(EmailTemplate::findOrFail($id));

        $show->field('id', 'ID');
        $show->field('name', 'Nome do Template');
        $show->field('subject', 'Assunto');
        $show->field('body', 'Corpo');
        $show->field('created_at', 'Criado em');
        $show->field('updated_at', 'Atualizado em');

        return $show;
    }
}
