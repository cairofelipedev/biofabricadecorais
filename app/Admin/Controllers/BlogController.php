<?php

namespace App\Admin\Controllers;

use OpenAdmin\Admin\Controllers\AdminController;
use OpenAdmin\Admin\Form;
use OpenAdmin\Admin\Grid;
use OpenAdmin\Admin\Show;
use App\Models\Blog;

class BlogController extends AdminController
{
    protected $title = 'Blog';

    protected function grid()
    {
        $grid = new Grid(new Blog);

        $grid->column('id', __('ID'))->sortable();
        $grid->column('title', 'Título'); // Nova coluna 'title' no grid
        $grid->column('category', 'Categoria');
        $grid->column('artwork', 'Arte')->image(); // 'artwork' atualizado
        $grid->column('mini_description', 'Mini Descrição'); // 'mini_description' atualizado
        $grid->column('content', 'Conteúdo')->limit(50); // 'content' atualizado
        $grid->column('publish', 'Publicado')->switch();
        $grid->column('created_at', __('Criado em'))->display(function ($value) {
            return \Carbon\Carbon::parse($value)->format('d/m/Y H:i:s');
        });

        return $grid;
    }

    protected function detail($id)
    {
        $show = new Show(Blog::findOrFail($id));

        $show->field('id', __('ID'));
        $show->field('title', 'Título'); // Nova coluna 'title' no detalhe
        $show->field('category', 'Categoria');
        $show->field('artwork', 'Arte')->image(); // 'artwork' atualizado
        $show->field('mini_description', 'Mini Descrição'); // 'mini_description' atualizado
        $show->field('content', 'Conteúdo'); // 'content' atualizado
        $show->field('publish', 'Publicado');
        $show->field('created_at', __('Criado em'))->as(function ($value) {
            return \Carbon\Carbon::parse($value)->format('d/m/Y H:i:s');
        });

        return $show;
    }

    protected function form()
    {
        $form = new Form(new Blog);

        $form->display('id', __('ID'));
        $form->text('title', 'Título')->rules('required|min:3|max:150'); // Campo 'title' adicionado
        $form->text('category', 'Categoria')->rules('required');
        $form->image('artwork', 'Arte')->uniqueName()->removable(); // 'artwork' atualizado
        $form->textarea('mini_description', 'Mini Descrição')->rules('required'); // 'mini_description' atualizado
        $form->textarea('content', 'Conteúdo')->rows(10)->rules('required'); // 'content' atualizado
        $form->switch('publish', 'Publicado')->default(false);

        return $form;
    }
}
