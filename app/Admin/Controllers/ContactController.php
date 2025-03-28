<?php

namespace App\Admin\Controllers;

use App\Models\Contact;
use App\Models\MktPublic;
use OpenAdmin\Admin\Controllers\AdminController;
use OpenAdmin\Admin\Form;
use OpenAdmin\Admin\Grid;
use OpenAdmin\Admin\Show;
use App\Models\AdminUser; // Importando AdminUser para carregar os responsáveis

class ContactController extends AdminController
{
    protected $title = 'Prospecção de Leads';

    protected function grid()
    {
        $grid = new Grid(new Contact());
        $grid->model()->orderBy('id', 'desc');

        $grid->column('created_at', 'Data e Hora')->display(function ($createdAt) {
            return \Carbon\Carbon::parse($createdAt)->format('d/m/Y H:i');
        });

        $grid->column('name', 'Nome');
        $grid->column('email', 'E-mail')->display(function ($email) {
            return empty($email) || strtolower($email) === 'n/a' ? 'não informado' : $email;
        });

        $grid->column('whatsapp', 'WhatsApp');
        $grid->column('instagram', 'Instagram');
        $grid->column('linkedin', 'LinkedIn');
        $grid->column('website', 'Link do site');
        $grid->column('reason', 'Motivo do contato / Interesse');
        $grid->column('potential', 'Potencial (R$)');
        $grid->column('job', 'Cargo');
        $grid->column('business', 'Instituição / Negócio');
        $grid->column('vertical', 'Vertical');
        $grid->column('interest', 'Interesse');

        $grid->column('deadline', 'Deadline');
        $grid->column('origin', 'Origem');
        $grid->column('channels', 'Canal');
        $grid->column('channels', 'Subcategoria Pública')->display(function ($channels) {
            $public = MktPublic::find($channels);
            return $public ? $public->name : 'Não informado';
        });

        // Estado e País agora só exibem o valor salvo
        $grid->column('uf', 'Estado');
        $grid->column('country', 'País');

        $grid->column('description', 'Observação / Descrição');

        // Pegamos os nomes dos responsáveis diretamente do AdminUser
        $grid->column('responsible', 'Responsável / Atendimento')->display(function ($id) {
            return AdminUser::find($id)?->name ?? 'Não informado';
        });

        $grid->column('negotiation_responsible', 'Indicar responsável na negociação')->display(function ($id) {
            return AdminUser::find($id)?->name ?? 'Não informado';
        });

        return $grid;
    }

    protected function form()
    {
        $form = new Form(new Contact());

        $form->text('name', 'Nome')->required();
        $form->email('email', 'E-mail')->required();
        $form->number('whatsapp', 'WhatsApp')->required();
        $form->text('instagram', 'Instagram');
        $form->text('linkedin', 'LinkedIn');
        $form->text('website', 'Link do site');
        $form->textarea('reason', 'Motivo do contato / Interesse')->required();
        $form->text('potential', 'Potencial (R$)')->required();
        $form->text('job', 'Cargo');
        $form->text('business', 'Instituição / Negócio');
        $form->checkbox('vertical', 'Vertical');

        $form->select('interest', 'Interesse')->options([
            'alto' => 'Alto',
            'medio' => 'Médio',
            'baixo' => 'Baixo',
            'nulo' => 'Nulo'
        ])->default('medio');

        $form->datetime('deadline', 'Deadline');

        $form->select('origin', 'Origem')->options([
            'equipe' => 'Equipe',
            'redacao' => 'Redação',
            'organico' => 'Orgânico',
            'reportagens' => 'Reportagens'
        ])->default('organico');

        $form->checkbox('channels', 'Canal');

        $form->select('channels', 'Subcategoria Pública')
            ->options(MktPublic::pluck('name', 'id'))
            ->rules('required');

        // Mantemos UF e País como campos de texto para entrada manual
        $form->text('uf', 'Estado');
        $form->text('country', 'País');

        $form->textarea('description', 'Observação / Descrição');

        // Carregamos os usuários de admin_users para os responsáveis
        $form->select('responsible', 'Responsável / Atendimento')->options(
            AdminUser::pluck('name', 'id')
        );

        $form->select('negotiation_responsible', 'Indicar responsável na negociação')->options(
            AdminUser::pluck('name', 'id')
        );

        return $form;
    }
}
