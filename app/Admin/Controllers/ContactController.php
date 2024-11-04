<?php

namespace App\Admin\Controllers;

use App\Models\Contact;
use OpenAdmin\Admin\Controllers\AdminController;
use OpenAdmin\Admin\Form;
use OpenAdmin\Admin\Grid;
use OpenAdmin\Admin\Show;

class ContactController extends AdminController
{   
        /**
     * Title for current resource.
     *
     * @var string
     */
    protected $title = 'Prospecção de Leads';

    protected function grid()
    {
        $grid = new Grid(new Contact());

        $grid->column('id', 'ID')->sortable();
        $grid->column('name', 'Nome'); // Nome
        $grid->column('email', 'Email');
        $grid->column('whatsapp', 'WhatsApp');
        $grid->column('interest', 'Interesse');
        $grid->column('type', 'Tipo');
        $grid->column('link', 'Link');
        $grid->column('channels', 'Canais'); // Novo campo
        $grid->column('potential', 'Potencial'); // Novo campo
        $grid->column('status', 'Status'); // Novo campo
        $grid->column('website', 'Website'); // Novo campo
        $grid->column('job', 'Cargo'); // Novo campo
        $grid->column('business', 'Negócio'); // Novo campo
        $grid->column('uf', 'UF'); // Novo campo
        $grid->column('material', 'Material'); // Novo campo
        $grid->column('origin', 'Origem'); // Novo campo
        $grid->column('responsible', 'Responsável'); // Novo campo
        $grid->column('description', 'Descrição'); // Novo campo
        $grid->column('created_at', 'Criado Em');
        $grid->column('updated_at', 'Atualizado Em');

        // Filtros
        $grid->filter(function (Grid\Filter $filter) {
            $filter->like('name', 'Nome');
            $filter->like('email', 'Email');
            $filter->like('whatsapp', 'WhatsApp');
            $filter->like('interest', 'Interesse');
            $filter->equal('type', 'Tipo');
            $filter->like('link', 'Link');
            $filter->like('channels', 'Canais'); // Novo campo
            $filter->like('potential', 'Potencial'); // Novo campo
            $filter->like('status', 'Status'); // Novo campo
            $filter->like('website', 'Website'); // Novo campo
            $filter->like('job', 'Cargo'); // Novo campo
            $filter->like('business', 'Negócio'); // Novo campo
            $filter->like('uf', 'UF'); // Novo campo
            $filter->like('material', 'Material'); // Novo campo
            $filter->like('origin', 'Origem'); // Novo campo
            $filter->like('responsible', 'Responsável'); // Novo campo
            $filter->like('description', 'Descrição'); // Novo campo
        });

        return $grid;
    }

    // Função para renderizar o formulário (Form)
    protected function form()
    {
        $form = new Form(new Contact());

        $form->text('name', 'Nome')->required(); // Nome
        $form->email('email', 'Email')->required();
        $form->text('whatsapp', 'WhatsApp')->required();
        $form->text('interest', 'Interesse')->required();
        $form->text('type', 'Tipo')->required();
        $form->url('link', 'Link')->required();
        $form->text('channels', 'Canais'); // Novo campo
        $form->text('potential', 'Potencial'); // Novo campo
        $form->text('status', 'Status'); // Novo campo
        $form->text('website', 'Website'); // Novo campo
        $form->text('job', 'Cargo'); // Novo campo
        $form->text('business', 'Negócio'); // Novo campo
        $form->text('uf', 'UF'); // Novo campo
        $form->text('material', 'Material'); // Novo campo
        $form->text('origin', 'Origem'); // Novo campo
        $form->text('responsible', 'Responsável'); // Novo campo
        $form->textarea('description', 'Descrição'); // Novo campo

        return $form;
    }

    // Função para exibir detalhes (Show)
    protected function detail($id)
    {
        $show = new Show(Contact::findOrFail($id));

        $show->field('id', 'ID');
        $show->field('name', 'Nome'); // Nome
        $show->field('email', 'Email');
        $show->field('whatsapp', 'WhatsApp');
        $show->field('interest', 'Interesse');
        $show->field('type', 'Tipo');
        $show->field('link', 'Link');
        $show->field('channels', 'Canais'); // Novo campo
        $show->field('potential', 'Potencial'); // Novo campo
        $show->field('status', 'Status'); // Novo campo
        $show->field('website', 'Website'); // Novo campo
        $show->field('job', 'Cargo'); // Novo campo
        $show->field('business', 'Negócio'); // Novo campo
        $show->field('uf', 'UF'); // Novo campo
        $show->field('material', 'Material'); // Novo campo
        $show->field('origin', 'Origem'); // Novo campo
        $show->field('responsible', 'Responsável'); // Novo campo
        $show->field('description', 'Descrição'); // Novo campo
        $show->field('created_at', 'Criado Em');
        $show->field('updated_at', 'Atualizado Em');

        return $show;
    }
}
