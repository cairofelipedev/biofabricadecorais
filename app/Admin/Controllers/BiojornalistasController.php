<?php

namespace App\Admin\Controllers;

use App\Models\Contact;
use OpenAdmin\Admin\Controllers\AdminController;
use OpenAdmin\Admin\Form;
use OpenAdmin\Admin\Grid;
use OpenAdmin\Admin\Show;
use App\Models\AdminUser; // Para carregar responsáveis

class BiojornalistasController extends AdminController
{
    protected $title = 'Matérias / Reportagens';

    protected function grid()
    {
        $grid = new Grid(new Contact());
        $grid->model()->where('type', 'biojornalista')->orderBy('id', 'desc'); // Filtro pelo tipo correto

        $grid->column('created_at', 'Data e Hora')->display(function ($createdAt) {
            return \Carbon\Carbon::parse($createdAt)->format('d/m/Y H:i');
        });

        $grid->column('name', 'Nome do veículo');
        $grid->column('link', 'Link da reportagem')->link();
        $grid->column('keywords', 'Palavras-chave');

        $grid->column('show_on_site', 'Mostrar no site')->bool();

        $grid->column('journalist_name', 'Nome do jornalista');
        $grid->column('interviewee_name', 'Nome do entrevistado');
        $grid->column('institution_name', 'Nome da instituição');
        $grid->column('event_name', 'Nome do evento');

        $grid->column('origin', 'Origem');
        $grid->column('channels', 'Canal');

        $grid->column('uf', 'Estado');
        $grid->column('country', 'País');

        $grid->column('description', 'Observação / Descrição');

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

        $form->hidden('type')->value('biojornalista'); // Garantindo o tipo correto

        $form->text('name', 'Nome do veículo')->required();
        $form->url('link', 'Link da reportagem')->required();
        $form->text('keywords', 'Palavras-chave')->required();

        $form->switch('show_on_site', 'Mostrar no site');

        $form->text('journalist_name', 'Nome do jornalista');
        $form->text('interviewee_name', 'Nome do entrevistado');
        $form->text('institution_name', 'Nome da instituição');
        $form->text('event_name', 'Nome do evento');

        $form->select('origin', 'Origem')->options([
            'equipe' => 'Equipe',
            'redacao' => 'Redação',
            'organico' => 'Orgânico',
            'reportagens' => 'Reportagens'
        ])->default('organico');

        $form->checkbox('channels', 'Canal');

        $form->text('uf', 'Estado');
        $form->text('country', 'País');

        $form->textarea('description', 'Observação / Descrição');

        // Carregar usuários da tabela admin_users
        $form->select('responsible', 'Responsável / Atendimento')->options(
            AdminUser::pluck('name', 'id')
        );

        $form->select('negotiation_responsible', 'Indicar responsável na negociação')->options(
            AdminUser::pluck('name', 'id')
        );

        return $form;
    }
}
