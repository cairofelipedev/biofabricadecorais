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
    protected $title = 'Projects';

    protected function grid()
    {
        $grid = new Grid(new Project());

        $grid->model()->with('user');

        $grid->column('id', 'ID')->sortable();
        $grid->column('funder', 'Funder');
        $grid->column('segment', 'Segment');
        $grid->column('channels', 'Channels');

        // Ajuste para exibir o nome do usuário associado
        $grid->column('user.name', 'User')->display(function ($userName) {
            return $userName ?: 'N/A';
        });

        $grid->column('hyperlink', 'Hyperlink')->link();
        $grid->column('announcement', 'Announcement');
        $grid->column('funding', 'Funding')->sortable();
        $grid->column('calls', 'Calls');
        $grid->column('benefits', 'Benefits');
        $grid->column('deadline', 'Deadline')->sortable();
        $grid->column('focus', 'Focus');
        $grid->column('difficulty', 'Difficulty');
        $grid->column('location', 'Location');
        $grid->column('description', 'Description')->limit(30);
        $grid->column('status', 'Status');
        $grid->column('created_at', 'Created At');
        $grid->column('updated_at', 'Updated At');

        return $grid;
    }

    protected function form()
    {
        $form = new Form(new Project());

        $form->text('funder', 'Funder')->required();
        $form->text('segment', 'Segment')->required();
        $form->text('channels', 'Channels')->required();
        $form->url('hyperlink', 'Hyperlink');
        $form->text('announcement', 'Announcement');
        $form->decimal('funding', 'Funding')->required();
        $form->text('calls', 'Calls');
        $form->text('benefits', 'Benefits');
        $form->date('deadline', 'Deadline');
        $form->text('focus', 'Focus');
        $form->text('difficulty', 'Difficulty');
        $form->text('location', 'Location');
        $form->textarea('description', 'Description');
        $form->select('status', 'Status')->options([
            'pending' => 'Pending',
            'in_progress' => 'In Progress',
            'completed' => 'Completed',
        ]);

        // Define o ID do usuário autenticado ao criar um novo projeto
        $form->hidden('user_id')->value(Auth::id());

        return $form;
    }

    protected function detail($id)
    {
        $show = new Show(Project::findOrFail($id));

        $show->field('id', 'ID');
        $show->field('funder', 'Funder');
        $show->field('segment', 'Segment');
        $show->field('channels', 'Channels');

        // Exibe o nome do usuário usando o relacionamento `user`
        $show->field('user.name', 'User');

        $show->field('hyperlink', 'Hyperlink');
        $show->field('announcement', 'Announcement');
        $show->field('funding', 'Funding');
        $show->field('calls', 'Calls');
        $show->field('benefits', 'Benefits');
        $show->field('deadline', 'Deadline');
        $show->field('focus', 'Focus');
        $show->field('difficulty', 'Difficulty');
        $show->field('location', 'Location');
        $show->field('description', 'Description');
        $show->field('status', 'Status');
        $show->field('created_at', 'Created At');
        $show->field('updated_at', 'Updated At');

        return $show;
    }
}
