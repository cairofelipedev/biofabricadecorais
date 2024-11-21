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
        $grid->column('category', 'Categoria');
        $grid->column('art', 'Arte')->image();
        $grid->column('description', 'Descrição');
        $grid->column('text', 'Texto')->limit(50);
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
        $show->field('category', 'Categoria');
        $show->field('art', 'Arte')->image();
        $show->field('description', 'Descrição');
        $show->field('text', 'Texto');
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
        $form->text('category', 'Categoria')->rules('required');
        $form->image('art', 'Arte')->uniqueName()->removable();
        $form->textarea('description', 'Descrição')->rules('required');
        $form->textarea('text', 'Texto')->rows(10)->rules('required');
        $form->switch('publish', 'Publicado')->default(false);

        return $form;
    }
}
