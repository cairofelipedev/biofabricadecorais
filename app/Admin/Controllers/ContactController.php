<?php

namespace App\Admin\Controllers;

use App\Models\Contact;
use OpenAdmin\Admin\Controllers\AdminController;
use OpenAdmin\Admin\Form;
use OpenAdmin\Admin\Grid;
use OpenAdmin\Admin\Show;

class ContactController extends AdminController
{
    // Função para renderizar a lista (Grid)
    protected function grid()
    {
        $grid = new Grid(new Contact());

        $grid->column('id', 'ID')->sortable();
        $grid->column('name', 'Name');
        $grid->column('email', 'Email');
        $grid->column('whatsapp', 'WhatsApp');
        $grid->column('interest', 'Interest');
        $grid->column('type', 'Type');
        $grid->column('link', 'Link');
        $grid->column('created_at', 'Created At');
        $grid->column('updated_at', 'Updated At');

        // Filtros
        $grid->filter(function (Grid\Filter $filter) {
            $filter->like('name', 'Name');
            $filter->like('email', 'Email');
            $filter->like('whatsapp', 'WhatsApp');
            $filter->like('interest', 'Interest');
            $filter->equal('type', 'Type');
            $filter->like('link', 'Link');
        });

        return $grid;
    }

    // Função para renderizar o formulário (Form)
    protected function form()
    {
        $form = new Form(new Contact());

        $form->text('name', 'Name')->required();
        $form->email('email', 'Email')->required();
        $form->text('whatsapp', 'WhatsApp')->required();
        $form->text('interest', 'Interest')->required();
        $form->text('type', 'Type')->required();
        $form->url('link', 'Link')->required();

        return $form;
    }

    // Função para exibir detalhes (Show)
    protected function detail($id)
    {
        $show = new Show(Contact::findOrFail($id));

        $show->field('id', 'ID');
        $show->field('name', 'Name');
        $show->field('email', 'Email');
        $show->field('whatsapp', 'WhatsApp');
        $show->field('interest', 'Interest');
        $show->field('type', 'Type');
        $show->field('link', 'Link');
        $show->field('created_at', 'Created At');
        $show->field('updated_at', 'Updated At');

        return $show;
    }
}
