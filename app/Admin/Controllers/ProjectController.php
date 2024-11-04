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
    protected $title = 'Projetos'; // Alterado para 'Projetos'

    protected function grid()
    {
        $grid = new Grid(new Project());

        $grid->model()->with('user');

        $grid->column('id', 'ID')->sortable();
        $grid->column('funder', 'Financiador'); // Alterado para 'Financiador'
        $grid->column('segment', 'Segmento'); // Alterado para 'Segmento'
        $grid->column('channels', 'Canais'); // Alterado para 'Canais'

        // Ajuste para exibir o nome do usuário associado
        $grid->column('user.name', 'Usuário')->display(function ($userName) {
            return $userName ?: 'N/A';
        });

        $grid->column('hyperlink', 'Hiperlink')->link(); // Alterado para 'Hiperlink'
        $grid->column('announcement', 'Anúncio'); // Alterado para 'Anúncio'
        $grid->column('funding', 'Financiamento')->sortable(); // Alterado para 'Financiamento'
        $grid->column('calls', 'Chamadas'); // Alterado para 'Chamadas'
        $grid->column('benefits', 'Benefícios'); // Alterado para 'Benefícios'
        $grid->column('deadline', 'Prazo'); // Alterado para 'Prazo'
        $grid->column('focus', 'Foco'); // Alterado para 'Foco'
        $grid->column('difficulty', 'Dificuldade'); // Alterado para 'Dificuldade'
        $grid->column('location', 'Localização'); // Alterado para 'Localização'
        $grid->column('contact', 'Contato'); // Alterado para 'Contato' (Nova coluna)
        $grid->column('description', 'Descrição')->limit(30); // Alterado para 'Descrição'
        $grid->column('status', 'Status');
        $grid->column('created_at', 'Criado Em'); // Alterado para 'Criado Em'
        $grid->column('updated_at', 'Atualizado Em'); // Alterado para 'Atualizado Em'

        return $grid;
    }

    protected function form()
    {
        $form = new Form(new Project());

        $form->text('funder', 'Financiador')->required(); // Alterado para 'Financiador'
        $form->text('segment', 'Segmento')->required(); // Alterado para 'Segmento'
        $form->text('channels', 'Canais')->required(); // Alterado para 'Canais'
        $form->url('hyperlink', 'Hiperlink'); // Alterado para 'Hiperlink'
        $form->text('announcement', 'Anúncio'); // Alterado para 'Anúncio'
        $form->text('funding', 'Financiamento')->required(); // Alterado para 'Financiamento'
        $form->text('calls', 'Chamadas'); // Alterado para 'Chamadas'
        $form->text('benefits', 'Benefícios'); // Alterado para 'Benefícios'
        $form->date('deadline', 'Prazo'); // Alterado para 'Prazo'
        $form->text('focus', 'Foco'); // Alterado para 'Foco'
        $form->text('difficulty', 'Dificuldade'); // Alterado para 'Dificuldade'
        $form->text('location', 'Localização'); // Alterado para 'Localização'
        $form->text('contact', 'Contato'); // Alterado para 'Contato' (Nova coluna)
        $form->textarea('description', 'Descrição'); // Alterado para 'Descrição'
        $form->select('status', 'Status')->options([
            'pending' => 'Pendente', // Alterado para 'Pendente'
            'in_progress' => 'Em Progresso', // Alterado para 'Em Progresso'
            'completed' => 'Concluído', // Alterado para 'Concluído'
        ]);

        // Define o ID do usuário autenticado ao criar um novo projeto
        $form->hidden('user_id')->value(Auth::id());

        return $form;
    }

    protected function detail($id)
    {
        $show = new Show(Project::findOrFail($id));

        $show->field('id', 'ID');
        $show->field('funder', 'Financiador'); // Alterado para 'Financiador'
        $show->field('segment', 'Segmento'); // Alterado para 'Segmento'
        $show->field('channels', 'Canais'); // Alterado para 'Canais'

        // Exibe o nome do usuário usando o relacionamento `user`
        $show->field('user.name', 'Usuário'); // Alterado para 'Usuário'

        $show->field('hyperlink', 'Hiperlink'); // Alterado para 'Hiperlink'
        $show->field('announcement', 'Anúncio'); // Alterado para 'Anúncio'
        $show->field('funding', 'Financiamento'); // Alterado para 'Financiamento'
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
