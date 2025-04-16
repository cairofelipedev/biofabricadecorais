<?php

namespace App\Admin\Controllers;

use App\Models\Institution;
use App\Models\ChannelSubcategory;
use OpenAdmin\Admin\Controllers\AdminController;
use OpenAdmin\Admin\Form;
use OpenAdmin\Admin\Grid;
use OpenAdmin\Admin\Show;
use App\Models\AdminUser;
use Illuminate\Support\Str;

class InstitutionController extends AdminController
{
    protected $title = 'Instituições de Referência';

    protected function grid()
    {
        $grid = new Grid(new Institution());

        $grid->column('created_at', 'Data e Hora')->display(function ($createdAt) {
            return \Carbon\Carbon::parse($createdAt)->format('d/m/Y H:i');
        });

        $grid->column('name', 'Nome da Instituição');
        $grid->column('email', 'E-mail'); // Adicionado campo de e-mail
        $grid->column('keywords', 'Palavras-chave');
        $grid->column('instagram', 'Instagram')->link();
        $grid->column('linkedin', 'LinkedIn')->link();

        $grid->column('funil', 'Funil')->display(function () {
            $url = route('contacts.convert-to-client', ['type' => 'institution', 'id' => $this->id]);
            return "<button class='btn btn-primary convert-to-client' data-url='{$url} data-type='institution''>Iniciar Funil</button>";
        });

        $grid->column('hyperlink', 'Link do site')->link();
        $grid->column('vertical', 'Vertical');
        $grid->column('origin', 'Origem');
        $grid->column('channels', 'Canal')->display(function ($channelId) {
            return ChannelSubcategory::find($channelId)?->name ?? 'Não informado';
        });

        $grid->column('subcategoria_publica', 'Subcategoria pública');
        $grid->column('uf', 'Estado');
        $grid->column('country', 'País');
        $grid->column('description', 'Observação / Descrição');

        $grid->column('user_id', 'Responsável / Atendimento')->display(function ($id) {
            return AdminUser::find($id)?->name ?? 'Não informado';
        });

        $grid->column('negotiation_responsible', 'Indicar responsável na negociação')->display(function ($id) {
            return AdminUser::find($id)?->name ?? 'Não informado';
        });

        return $grid;
    }

    protected function form()
    {
        $form = new Form(new Institution());

        $form->text('name', 'Nome da Instituição')->required();
        $form->email('email', 'E-mail')->required(); // Adicionando campo de e-mail
        $form->text('keywords', 'Palavras-chave')->required();
        $form->text('instagram', 'Instagram');
        $form->url('linkedin', 'LinkedIn');
        $form->url('hyperlink', 'Link do site');

        $form->text('vertical', 'Vertical');

        $form->select('origin', 'Origem')->options([
            'equipe' => 'Equipe',
            'redacao' => 'Redação',
            'organico' => 'Orgânico',
            'reportagens' => 'Reportagens'
        ])->default('organico');

        $form->select('channels', 'Canal')->options(
            ChannelSubcategory::pluck('name', 'id')
        );

        $form->text('subcategoria_publica', 'Subcategoria pública');
        $form->text('uf', 'Estado');
        $form->text('country', 'País');
        $form->textarea('description', 'Observação / Descrição');

        $form->select('user_id', 'Responsável / Atendimento')->options(
            AdminUser::pluck('name', 'id')
        );

        $form->select('negotiation_responsible', 'Indicar responsável na negociação')->options(
            AdminUser::pluck('name', 'id')
        );

        return $form;
    }

    protected function detail($id)
    {
        $show = new Show(Institution::findOrFail($id));

        $show->field('created_at', 'Data e Hora');
        $show->field('name', 'Nome da Instituição');
        $show->field('email', 'E-mail'); // Adicionado campo de e-mail
        $show->field('keywords', 'Palavras-chave');
        $show->field('instagram', 'Instagram')->link();
        $show->field('linkedin', 'LinkedIn')->link();
        $show->field('hyperlink', 'Link do site')->link();
        $show->field('vertical', 'Vertical');
        $show->field('origin', 'Origem');

        $show->field('channels', 'Canal')->as(function ($channelId) {
            return ChannelSubcategory::find($channelId)?->name ?? 'Não informado';
        });

        $show->field('subcategoria_publica', 'Subcategoria pública');
        $show->field('uf', 'Estado');
        $show->field('country', 'País');
        $show->field('description', 'Observação / Descrição');

        $show->field('responsible', 'Responsável / Atendimento')->as(function ($id) {
            return AdminUser::find($id)?->name ?? 'Não informado';
        });

        $show->field('negotiation_responsible', 'Indicar responsável na negociação')->as(function ($id) {
            return AdminUser::find($id)?->name ?? 'Não informado';
        });

        return $show;
    }
}
