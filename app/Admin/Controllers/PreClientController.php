<?php

namespace App\Admin\Controllers;

use App\Models\Client;
use OpenAdmin\Admin\Controllers\AdminController;
use OpenAdmin\Admin\Form;
use OpenAdmin\Admin\Grid;
use OpenAdmin\Admin\Show;

class PreClientController extends AdminController
{
    protected $title = 'Funil de Negociação';

    protected function grid()
    {
        $grid = new Grid(new Client());

        $grid->model()->where('status', 'pré');

        $grid->column('id', 'ID')->sortable();
        $grid->column('name', 'Nome');
        $grid->column('email', 'Email')->display(function ($email) {
            return empty($email) || strtolower($email) === 'n/a' ? 'não informado' : $email;
        });
        $grid->column('whatsapp', 'WhatsApp')->display(function ($whatsapp) {
            return empty($whatsapp) || strtolower($whatsapp) === 'n/a' ? 'não informado' : $whatsapp;
        });

        $grid->column('apresentacao', 'Apresentação')->display(function ($value) {
            return $value ? '✔️' : '❌';
        });

        $grid->column('proposta', 'Proposta')->display(function ($value) {
            return $value ? '✔️' : '❌';
        });

        $grid->column('negociacao', 'Negociação')->display(function ($value) {
            return $value ? '✔️' : '❌';
        });

        $grid->column('aprovacao', 'Aprovação')->display(function ($value) {
            return $value ? '✔️' : '❌';
        });

        $grid->column('status_aprovacao', 'Status Aprovação');
        $grid->column('validacao', 'Validado?')->display(function ($valido) {
            return $valido ? '✔️ Sim' : '❌ Não';
        });

        $grid->filter(function (Grid\Filter $filter) {
            $filter->like('name', 'Nome');
            $filter->like('email', 'Email');
            $filter->like('whatsapp', 'WhatsApp');
            $filter->equal('status_aprovacao', 'Status Aprovação')->select([
                'SIM' => 'SIM',
                'NÃO' => 'NÃO',
                'PARCIAL' => 'PARCIAL'
            ]);
        });

        return $grid;
    }

    protected function form()
    {
        $form = new Form(new Client());

        $form->text('name', 'Nome')->required();
        $form->email('email', 'Email')->required();
        $form->text('whatsapp', 'WhatsApp')->required();
        $form->hidden('status')->value('pré');

        $form->ckeditor('apresentacao', 'Apresentação');
        $form->ckeditor('proposta', 'Proposta');
        $form->ckeditor('negociacao', 'Negociação');
        $form->ckeditor('aprovacao', 'Aprovação');

        $form->select('status_aprovacao', 'Status da Aprovação')->options([
            'SIM' => 'SIM',
            'NÃO' => 'NÃO',
            'PARCIAL' => 'PARCIAL',
        ])->default(null);

        $form->switch('validacao', 'Validação Final')->default(false);
        return $form;
    }

    protected function detail($id)
    {
        $show = new Show(Client::findOrFail($id));

        $show->field('id', 'ID');
        $show->field('name', 'Nome');
        $show->field('email', 'Email');
        $show->field('whatsapp', 'WhatsApp');
        $show->field('status', 'Status');

        $show->field('apresentacao', 'Apresentação')->as(fn($v) => $v)->unescape();
        $show->field('proposta', 'Proposta')->as(fn($v) => $v)->unescape();
        $show->field('negociacao', 'Negociação')->as(fn($v) => $v)->unescape();
        $show->field('aprovacao', 'Aprovação')->as(fn($v) => $v)->unescape();

        $show->field('status_aprovacao', 'Status da Aprovação');
        $show->field('validacao', 'Validação Final')->as(function ($value) {
            return $value ? '✔️ Aprovado' : '❌ Não Aprovado';
        });

        $show->field('created_at', 'Criado Em');
        $show->field('updated_at', 'Atualizado Em');

        return $show;
    }
}
