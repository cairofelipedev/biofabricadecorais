<?php

namespace App\Admin\Controllers;

use App\Models\Contact;
use App\Models\MktPublic;
use OpenAdmin\Admin\Controllers\AdminController;
use OpenAdmin\Admin\Form;
use OpenAdmin\Admin\Grid;
use OpenAdmin\Admin\Show;

class ContactController extends AdminController
{
    protected $title = 'Prospecção de Leads';

    protected function grid()
    {
        $grid = new Grid(new Contact());
        $grid->model()->where(function ($query) {
            $query->whereNotIn('status', ['pre'])
                ->orWhereNull('status');
        });
        $grid->column('id', 'ID')->sortable();
        $grid->column('name', 'Nome');
        $grid->column('email', 'Email')->display(function ($email) {
            return empty($email) || strtolower($email) === 'n/a' ? 'não informado' : $email;
        });
        $grid->column('pre_cliente', 'Pré Cliente')->display(function () {
            $url = route('contacts.convert-to-client', ['id' => $this->id]);
            return "<button class='btn btn-primary convert-to-client' data-url='{$url}'>Pré Cliente</button>";
        });
        $grid->column('whatsapp', 'WhatsApp')->display(function ($whatsapp) {
            return empty($whatsapp) || strtolower($whatsapp) === 'n/a' ? 'não informado' : $whatsapp;
        });
        $grid->column('interest', 'Interesse');
        $grid->column('type', 'Tipo')->display(function ($type) {
            $types = [
                'pf' => 'Pessoa Física',
                'pj' => 'Pessoa Jurídica',
                'biojornalista' => 'Biojornalista',
                'biovoluntario' => 'Biovoluntário',
                'biosimpatizante' => 'Biosimpatizante'
            ];
            return $types[$type] ?? $type;
        });
        $grid->column('link', 'Link');
        $grid->column('channels', 'Subcategoria Pública')->display(function ($channels) {
            $public = MktPublic::find($channels);
            return $public ? $public->name : 'Não informado';
        });

        $grid->column('status', 'Status')->display(function ($status) {
            return ucfirst($status);
        });

        $grid->column('potential', 'Potencial');
        $grid->column('website', 'Website');
        $grid->column('job', 'Cargo');
        $grid->column('business', 'Negócio');
        $grid->column('uf', 'UF');
        $grid->column('origin', 'Origem');
        $grid->column('responsible', 'Responsável');
        $grid->column('description', 'Descrição');

        $grid->column('created_at', 'Criado Em')->display(function ($createdAt) {
            return \Carbon\Carbon::parse($createdAt)->format('d/m/Y');
        });
        $grid->column('updated_at', 'Atualizado Em')->display(function ($updatedAt) {
            return \Carbon\Carbon::parse($updatedAt)->format('d/m/Y');
        });

        $grid->filter(function (Grid\Filter $filter) {
            $filter->equal('type', 'Tipo')->select([
                'pf' => 'Pessoa Física',
                'pj' => 'Pessoa Jurídica',
                'biojornalista' => 'Biojornalista',
                'biovoluntario' => 'Biovoluntário',
                'biosimpatizante' => 'Biosimpatizante'
            ]);
            $filter->like('name', 'Nome');
            $filter->like('email', 'Email');
            $filter->like('whatsapp', 'WhatsApp');
            $filter->like('interest', 'Interesse');
            $filter->like('potential', 'Potencial');
            $filter->like('status', 'Status');
            $filter->like('business', 'Negócio');
            $filter->like('uf', 'UF');
            $filter->like('origin', 'Origem');
            $filter->like('responsible', 'Responsável');
        });

        return $grid;
    }

    protected function form()
    {
        $form = new Form(new Contact());

        $form->text('name', 'Nome')->required();
        $form->email('email', 'Email');
        $form->text('whatsapp', 'WhatsApp');
        $form->text('interest', 'Interesse');
        $form->text('type', 'Tipo')->required();
        $form->url('link', 'Link');

        // Campo para vincular subcategorias públicas ao contato (salvar em "channels")
        $form->select('channels', 'Subcategoria Pública')
            ->options(MktPublic::pluck('name', 'id'))
            ->rules('required');

        $form->text('potential', 'Potencial');

        // Adicionado select com opções para status
        $form->select('status', 'Status')
            ->options([
                'encaminhado' => 'Encaminhado',
                'frio' => 'Frio',
                'inativo' => 'Inativo'
            ])->default('encaminhado');

        $form->text('website', 'Website');
        $form->text('job', 'Cargo');
        $form->text('business', 'Negócio');
        $form->text('uf', 'UF');
        $form->text('origin', 'Origem');
        $form->text('responsible', 'Responsável');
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
        $show->field('type', 'Tipo');
        $show->field('link', 'Link');
        $show->field('channels', 'Subcategoria Pública')->as(function ($channels) {
            $public = MktPublic::find($channels);
            return $public ? $public->name : 'Não informado';
        });

        $show->field('status', 'Status')->as(function ($status) {
            return ucfirst($status);
        });

        $show->field('potential', 'Potencial');
        $show->field('website', 'Website');
        $show->field('job', 'Cargo');
        $show->field('business', 'Negócio');
        $show->field('uf', 'UF');
        $show->field('origin', 'Origem');
        $show->field('responsible', 'Responsável');
        $show->field('description', 'Descrição');
        $show->field('created_at', 'Criado Em');
        $show->field('updated_at', 'Atualizado Em');

        return $show;
    }
}
