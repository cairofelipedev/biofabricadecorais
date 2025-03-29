<?php

namespace App\Admin\Controllers;

use App\Models\Project;
use OpenAdmin\Admin\Controllers\AdminController;
use OpenAdmin\Admin\Form;
use OpenAdmin\Admin\Grid;
use OpenAdmin\Admin\Show;
use Illuminate\Support\Facades\Auth;

class ProjectController extends AdminController
{
    protected $title = 'Projetos';

    protected function grid()
    {
        $grid = new Grid(new Project());

        $grid->model()->with('user');

        $grid->column('id', 'ID')->sortable();
        $grid->column('funder', 'Financiador');
        $grid->column('segment', 'Segmento');
        $grid->column('channels', 'Canal');
        $grid->column('responsible', 'Responsável');
        $grid->column('hyperlink', 'Hiperlink')->link();
        $grid->column('announcement', 'Edital');
        $grid->column('funding', 'Recurso')->sortable();
        $grid->column('calls', 'Chamada');
        $grid->column('benefits', 'Benefícios');
        $grid->column('deadline', 'Prazo');
        $grid->column('focus', 'Foco');
        $grid->column('difficulty', 'Dificuldade');
        $grid->column('location', 'Localização');
        $grid->column('contact', 'Contato');
        $grid->column('description', 'Descrição')->limit(30);
        $grid->column('status', 'Status');
        $grid->column('created_at', 'Criado Em');
        $grid->column('updated_at', 'Atualizado Em');
        $grid->column('interest_level', 'Nível de Interesse');
        $grid->column('contact_email', 'E-mail para dúvidas');
        $grid->column('contact_phone', 'Telefone para dúvidas');
        $grid->column('critical_points', 'Pontos Críticos');
        $grid->column('origin', 'Origem');
        $grid->column('uf', 'UF');
        $grid->column('country', 'País');
        $grid->column('observation', 'Observação');
        $grid->column('negotiation_responsible', 'Responsável pela Negociação');
        $grid->column('direction_notes', 'Notas da Direção');

        return $grid;
    }

    protected function form()
    {
        $form = new Form(new Project());

        $form->text('funder', 'Financiador')->required(); 
        $form->text('segment', 'Segmento')->required();
        $form->text('channels', 'Canal')->required();
        $form->url('hyperlink', 'Hiperlink');
        $form->text('announcement', 'Edital');
        $form->text('funding', 'Financiamento')->required();
        $form->text('calls', 'Chamadas');
        $form->text('benefits', 'Benefícios');
        $form->date('deadline', 'Prazo');
        $form->text('focus', 'Foco');
        $form->text('difficulty', 'Dificuldade');
        $form->text('location', 'Localização');
        $form->text('contact', 'Contato');
        $form->textarea('description', 'Descrição');
        $form->select('status', 'Status')->options([
            'pending' => 'Pendente',
            'in_progress' => 'Em Progresso',
            'completed' => 'Concluído',
        ]);
        $form->select('interest_level', 'Nível de Interesse')->options([
            'Alto' => 'Alto',
            'Médio' => 'Médio',
            'Baixo' => 'Baixo',
            'Nulo' => 'Nulo',
        ]);
        $form->text('contact_email', 'E-mail para dúvidas');
        $form->text('contact_phone', 'Telefone para dúvidas');
        $form->textarea('critical_points', 'Pontos Críticos');
        $form->select('origin', 'Origem')->options([
            'Equipe' => 'Equipe',
            'Redação' => 'Redação',
            'Orgânico' => 'Orgânico',
            'Reportagens' => 'Reportagens',
        ]);
        $form->text('uf', 'UF');
        $form->text('country', 'País');
        $form->textarea('observation', 'Observação');
        $form->text('negotiation_responsible', 'Responsável pela Negociação');
        $form->textarea('direction_notes', 'Notas da Direção');

        $form->hidden('user_id')->value(Auth::id());

        return $form;
    }

    protected function detail($id)
    {
        $show = new Show(Project::findOrFail($id));

        $show->field('id', 'ID');
        $show->field('funder', 'Financiador');
        $show->field('segment', 'Segmento');
        $show->field('channels', 'Canal');
        $show->field('hyperlink', 'Hiperlink');
        $show->field('announcement', 'Edital');
        $show->field('funding', 'Recurso');
        $show->field('calls', 'Chamada');
        $show->field('benefits', 'Benefícios');
        $show->field('deadline', 'Prazo');
        $show->field('focus', 'Foco');
        $show->field('difficulty', 'Dificuldade');
        $show->field('location', 'Localização');
        $show->field('contact', 'Contato');
        $show->field('description', 'Descrição');
        $show->field('status', 'Status');
        $show->field('interest_level', 'Nível de Interesse');
        $show->field('contact_email', 'E-mail para dúvidas');
        $show->field('contact_phone', 'Telefone para dúvidas');
        $show->field('critical_points', 'Pontos Críticos');
        $show->field('origin', 'Origem');
        $show->field('uf', 'UF');
        $show->field('country', 'País');
        $show->field('observation', 'Observação');
        $show->field('negotiation_responsible', 'Responsável pela Negociação');
        $show->field('direction_notes', 'Notas da Direção');
        $show->field('created_at', 'Criado Em');
        $show->field('updated_at', 'Atualizado Em');

        return $show;
    }
}
