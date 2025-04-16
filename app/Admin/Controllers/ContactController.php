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
        $grid->model()
        ->whereRaw("COALESCE(status, '') != 'pre'")
        ->orderBy('id', 'desc');

        $grid->column('created_at', 'Data e Hora')->display(function ($createdAt) {
            return \Carbon\Carbon::parse($createdAt)->format('d/m/Y H:i');
        });

        $grid->column('name', 'Nome')->display(function ($value) {
            return strlen($value) > 50 ? substr($value, 0, 50) . '...' : $value;
        });
        $grid->column('email', 'E-mail')->display(function ($email) {
            return empty($email) || strtolower($email) === 'n/a' ? 'não informado' : $email;
        });

        $grid->column('funil', 'Funil')->display(function () {
         $url = route('contacts.convert-to-client', ['type' => 'contact', 'id' => $this->id]);
            return "<button class='btn btn-primary convert-to-client' data-url='{$url} data-type='contact''>Iniciar Funil</button>";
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

        $form->email('email', 'E-mail');
        $form->number('whatsapp', 'WhatsApp');
        $form->text('instagram', 'Instagram');
        $form->text('linkedin', 'LinkedIn');
        $form->text('link', 'Link do site');

        $form->text('potential', 'Potencial (R$)');
        $form->text('job', 'Cargo');
        $form->text('business', 'Instituição / Negócio');

        $form->text('vertical', 'Vertical');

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

        // $form->checkbox('channels', 'Canal');
        $form->select('channels', 'Público')
            ->options(MktPublic::pluck('name', 'id'))
            ->rules('required');

        $form->text('uf', 'Estado');
        $form->text('country', 'País');
        $form->textarea('description', 'Observação / Descrição');

        $form->select('responsible', 'Responsável / Atendimento')->options(
            AdminUser::pluck('name', 'id')
        );

        $form->select('negotiation_responsible', 'Indicar responsável na negociação')->options(
            AdminUser::pluck('name', 'id')
        );

        return $form;
    }
}
