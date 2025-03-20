<?php

namespace App\Admin\Controllers;

use OpenAdmin\Admin\Controllers\AdminController;
use OpenAdmin\Admin\Form;
use OpenAdmin\Admin\Grid;
use OpenAdmin\Admin\Show;
use App\Models\RestorationActivityEntryType;
use App\Models\RestorationActivitySubcategory;

class RestorationActivityEntryTypeController extends AdminController
{
    protected $title = 'Tipos de Entradas';

    protected function grid()
    {
        $grid = new Grid(new RestorationActivityEntryType);

        $grid->model()->orderBy('created_at', 'desc');

        $grid->column('id', 'ID')->sortable();
        $grid->column('activity.name', 'Atividade');
        $grid->column('type', 'Tipo de Entrada');
        $grid->column('created_at', 'Criado em');
        $grid->column('updated_at', 'Atualizado em');

        return $grid;
    }

    protected function form()
    {
        $form = new Form(new RestorationActivityEntryType);

        $form->select('activity_id', 'Atividade')
            ->options(RestorationActivitySubcategory::all()->pluck('name', 'id'))
            ->rules('required');

        $form->select('type', 'Tipo de Entrada')
            ->options([
                'input' => 'Input',
                'dropdown' => 'Dropdown',
                'textarea' => 'Textarea',
                'video' => 'Vídeo',
                'img' => 'Imagem',
                'images' => 'Múltiplas Imagens',
            ])
            ->rules('required');

        return $form;
    }

    protected function detail($id)
    {
        $show = new Show(RestorationActivityEntryType::findOrFail($id));

        $show->field('id', 'ID');
        $show->field('activity.name', 'Atividade');
        $show->field('type', 'Tipo de Entrada');
        $show->field('created_at', 'Criado em');
        $show->field('updated_at', 'Atualizado em');

        return $show;
    }
}
