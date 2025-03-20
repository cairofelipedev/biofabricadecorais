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
    protected $title = 'Atividades da Restauração';

    protected function grid()
    {
        $grid = new Grid(new RestorationActivitySubcategory);
        $grid->model()->orderBy('created_at', 'desc');

        $grid->column('id', 'ID')->sortable();
        $grid->column('name', 'Nome');
        $grid->column('category.name', 'Categoria');
        $grid->column('frequency', 'Frequência');
        $grid->column('Entries', 'Entradas')->display(function () {
            $url = "/admin/restauracao-entradas?activity_id={$this->id}";
            return "<a href='{$url}' class='btn btn-primary'>Gerenciar Entradas</a>";
        });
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

        $form->select('frequency', 'Frequência')
            ->options([
                'Mensal' => 'Mensal',
                'Diário' => 'Diário',
                'Sob Demanda' => 'Sob Demanda',
            ])
            ->rules('required');

        // Seleção de atividades anteriores
        $form->multipleSelect('previousActivities', 'Atividades Anteriores')
            ->options(RestorationActivitySubcategory::all()->pluck('name', 'id'))
            ->help('Selecione atividades que devem ser concluídas antes desta.');

        // Seleção de atividades posteriores
        $form->multipleSelect('nextActivities', 'Atividades Posteriores')
            ->options(RestorationActivitySubcategory::all()->pluck('name', 'id'))
            ->help('Selecione atividades que serão geradas após a conclusão desta.');

        return $form;
    }
    protected function detail($id)
    {
        $show = new Show(RestorationActivitySubcategory::findOrFail($id));

        $show->field('id', 'ID');
        $show->field('name', 'Nome');
        $show->field('category.name', 'Categoria');
        $show->field('frequency', 'Frequência'); // Nova coluna
        $show->field('created_at', 'Criado em');
        $show->field('updated_at', 'Atualizado em');

        return $show;
    }
}
