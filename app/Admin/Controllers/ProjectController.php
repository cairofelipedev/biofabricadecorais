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
        // Ajuste para exibir o nome do usuário associado
        // $grid->column('user.name', 'Usuário')->display(function ($userName) {
        //     return $userName ?: 'N/A';
        // });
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
        
        $form->hidden('user_id')->value(Auth::id());

        return $form;
    }

    protected function detail($id)
    {
        $show = new Show(Project::findOrFail($id));

        $show->field('id', 'ID');
        $show->field('funder', 'Financiador'); // Alterado para 'Financiador'
        $show->field('segment', 'Segmento'); // Alterado para 'Segmento'
        $show->field('channels', 'Canal'); // Alterado para 'Canais'

        // Exibe o nome do usuário usando o relacionamento `user`
        $show->field('user.name', 'Usuário'); // Alterado para 'Usuário'

        $show->field('hyperlink', 'Hiperlink'); // Alterado para 'Hiperlink'
        $show->field('announcement', 'Edital'); // Alterado para 'Anúncio'
        $show->field('funding', 'Recurso'); // Alterado para 'Financiamento'
        $show->field('calls', 'Chamadas'); // Alterado para 'Chamadas'
        $show->field('benefits', 'Benefícios'); // Alterado para 'Benefícios'
        $show->field('deadline', 'Prazo'); // Alterado para 'Prazo'
        $show->field('focus', 'Foco'); // Alterado para 'Foco'
        $show->field('difficulty', 'Dificuldade'); // Alterado para 'Dificuldade'
        $show->field('location', 'Localização'); // Alterado para 'Localização'
        $show->field('contact', 'Contato'); // Alterado para 'Contato' (Nova coluna)
        $show->field('description', 'Descrição'); // Alterado para 'Descrição'
        $show->field('status', 'Status');
        $show->field('created_at', 'Criado Em'); // Alterado para 'Criado Em'
        $show->field('updated_at', 'Atualizado Em'); // Alterado para 'Atualizado Em'

        return $show;
    }
}
