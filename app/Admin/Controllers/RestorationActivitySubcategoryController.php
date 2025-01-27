<?php

namespace App\Admin\Controllers;

use OpenAdmin\Admin\Controllers\AdminController;
use OpenAdmin\Admin\Form;
use OpenAdmin\Admin\Grid;
use OpenAdmin\Admin\Show;
use App\Models\RestorationActivitySubcategory;
use App\Models\RestorationActivityCategory;

class RestorationActivitySubcategoryController extends AdminController
{
    protected $title = 'Subcategorias de Atividades de Restauração';

    protected function grid()
    {
        $grid = new Grid(new RestorationActivitySubcategory);
        $grid->model()->orderBy('created_at', 'desc');

        $grid->column('id', 'ID')->sortable();
        $grid->column('name', 'Nome');
        $grid->column('category.name', 'Categoria');
        $grid->column('frequency', 'Frequência'); // Nova coluna
        $grid->column('allow_description', 'Permite Descrição')->bool();
        $grid->column('allow_geolocation', 'Permite Geolocalização')->bool();
        $grid->column('allow_lote', 'Permite Lote')->bool();
        $grid->column('allow_images', 'Permite Imagens')->bool();
        $grid->column('created_at', 'Criado em');
        $grid->column('updated_at', 'Atualizado em');

        return $grid;
    }

    protected function form()
    {
        $form = new Form(new RestorationActivitySubcategory);

        $form->select('category_id', 'Categoria')
            ->options(RestorationActivityCategory::all()->pluck('name', 'id'))
            ->rules('required');
        $form->text('name', 'Nome')->rules('required|min:3|max:100');
        $form->switch('allow_description', 'Permite Descrição');
        $form->switch('allow_geolocation', 'Permite Geolocalização');
        $form->switch('allow_lote', 'Permite Lote');
        $form->switch('allow_images', 'Permite Imagens');
        $form->select('frequency', 'Frequência') // Select com as opções
            ->options([
                'Mensal' => 'Mensal',
                'Diário' => 'Diário',
                'Sob Demanda' => 'Sob Demanda',
            ])
            ->rules('required');

        return $form;
    }

    protected function detail($id)
    {
        $show = new Show(RestorationActivitySubcategory::findOrFail($id));

        $show->field('id', 'ID');
        $show->field('name', 'Nome');
        $show->field('category.name', 'Categoria');
        $show->field('allow_description', 'Permite Descrição')->as(function ($value) {
            return $value ? 'Sim' : 'Não';
        });
        $show->field('allow_geolocation', 'Permite Geolocalização')->as(function ($value) {
            return $value ? 'Sim' : 'Não';
        });
        $show->field('allow_lote', 'Permite Lote')->as(function ($value) {
            return $value ? 'Sim' : 'Não';
        });
        $show->field('allow_images', 'Permite Imagens')->as(function ($value) {
            return $value ? 'Sim' : 'Não';
        });
        $show->field('frequency', 'Frequência'); // Nova coluna
        $show->field('created_at', 'Criado em');
        $show->field('updated_at', 'Atualizado em');

        return $show;
    }
}
