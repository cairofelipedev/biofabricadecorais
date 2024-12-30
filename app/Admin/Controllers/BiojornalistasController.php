<?php

namespace App\Admin\Controllers;

use App\Models\Contact;
use OpenAdmin\Admin\Controllers\AdminController;
use OpenAdmin\Admin\Form;
use OpenAdmin\Admin\Grid;
use OpenAdmin\Admin\Show;

class BiojornalistasController extends AdminController
{
    /**
     * Title for current resource.
     *
     * @var string
     */
    protected $title = 'Materias / Reportagens';

    protected function grid()
    {
        $grid = new Grid(new Contact());

        // Filtro automático para mostrar apenas biojornalistas
        $grid->model()->where('type', 'biojornalista');
        $grid->column('name', 'Nome');
        $grid->column('email', 'Email')->display(function ($email) {
            return empty($email) || strtolower($email) === 'n/a' ? 'não informado' : $email;
        });
        $grid->column('whatsapp', 'WhatsApp')->display(function ($whatsapp) {
            return empty($whatsapp) || strtolower($whatsapp) === 'n/a' ? 'não informado' : $whatsapp;
        });
        $grid->column('Link', 'Link');
        $grid->column('channels', 'Canal');
        $grid->column('uf', 'UF');
        $grid->column('created_at', 'Criado Em')->display(function ($createdAt) {
            return \Carbon\Carbon::parse($createdAt)->format('d/m/Y');
        });

        // Filtros adicionais se necessário
        $grid->filter(function (Grid\Filter $filter) {
            $filter->like('name', 'Nome');
            $filter->like('email', 'Email');
            $filter->like('whatsapp', 'WhatsApp');
            $filter->like('interest', 'Interesse');
            $filter->like('potential', 'Potencial');
            $filter->like('status', 'Status');
        });

        return $grid;
    }

    protected function form()
    {
        $form = new Form(new Contact());

        $form->text('name', 'Nome')->required();
        $form->email('email', 'Email')->required();
        $form->text('whatsapp', 'WhatsApp')->required();
        $form->text('interest', 'Interesse')->required();
        $form->hidden('type')->value('biojornalista'); // Campo oculto para garantir o tipo
        $form->url('link', 'Link')->required();
        $form->text('channels', 'Canal');
        $form->text('potential', 'Potencial');
        $form->text('status', 'Status');
        $form->text('uf', 'UF');
        $form->textarea('description', 'Descrição');

        return $form;
    }

    protected function detail($id)
    {
        $show = new Show(Contact::findOrFail($id));

        $show->field('id', 'ID');
        $show->field('name', 'Nome');
        $show->field('email', 'Email');
        $show->field('whatsapp', 'WhatsApp');
        $show->field('interest', 'Interesse');
        $show->field('link', 'Link');
        $show->field('channels', 'Canal');
        $show->field('potential', 'Potencial');
        $show->field('status', 'Status');
        $show->field('uf', 'UF');
        $show->field('description', 'Descrição');
        $show->field('created_at', 'Criado Em');
        $show->field('updated_at', 'Atualizado Em');

        return $show;
    }
}
