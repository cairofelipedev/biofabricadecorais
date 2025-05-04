<?php

namespace App\Admin\Controllers;

use OpenAdmin\Admin\Controllers\AdminController;
use OpenAdmin\Admin\Form;
use OpenAdmin\Admin\Grid;
use OpenAdmin\Admin\Show;
use App\Models\Banner;

class BannerController extends AdminController
{
    protected $title = 'Banners';

    protected function grid()
    {
        $grid = new Grid(new Banner);

        $grid->column('id', __('ID'))->sortable();
        $grid->column('title', 'Título');
        $grid->column('subtitle', 'Subtítulo');
        $grid->column('image_desktop', 'Imagem Desktop')->image();
        $grid->column('image_mobile', 'Imagem Mobile')->image();
        $grid->column('page', 'Página');
        $grid->column('btn_name', 'Nome do Botão');
        $grid->column('btn_link', 'Link do Botão')->link();
        $grid->column('publish', 'Publicado')->switch();
        $grid->column('created_at', __('Criado em'))->display(function ($value) {
            return \Carbon\Carbon::parse($value)->format('d/m/Y H:i:s');
        });

        return $grid;
    }

    protected function detail($id)
    {
        $show = new Show(Banner::findOrFail($id));

        $show->field('id', __('ID'));
        $show->field('title', 'Título');
        $show->field('subtitle', 'Subtítulo');
        $show->field('image_desktop', 'Imagem Desktop')->image();
        $show->field('image_mobile', 'Imagem Mobile')->image();
        $show->field('page', 'Página');
        $show->field('btn_name', 'Nome do Botão');
        $show->field('btn_link', 'Link do Botão');
        $show->field('publish', 'Publicado');
        $show->field('created_at', __('Criado em'))->as(function ($value) {
            return \Carbon\Carbon::parse($value)->format('d/m/Y H:i:s');
        });

        return $show;
    }

    protected function form()
    {
        $form = new Form(new Banner);

        $form->display('id', __('ID'));
        $form->text('title', 'Título')->rules('required|min:3|max:100');
        $form->text('subtitle', 'Subtítulo')->rules('nullable|max:255');
        $form->image('image_desktop', 'Imagem Desktop')->uniqueName()->removable();
        $form->image('image_mobile', 'Imagem Mobile')->uniqueName()->removable();
        $form->select('page', 'Página')
            ->options([
                'HOME' => 'HOME',
                'LOJA' => 'LOJA',
            ])
            ->rules('required');
        $form->text('btn_name', 'Nome do Botão')->rules('nullable|max:50');
        $form->url('btn_link', 'Link do Botão')->rules('nullable|url');
        $form->switch('publish', 'Publicado')->default(false);

        return $form;
    }
}
