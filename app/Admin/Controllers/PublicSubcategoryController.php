<?php

namespace App\Admin\Controllers;

use OpenAdmin\Admin\Controllers\AdminController;
use OpenAdmin\Admin\Form;
use OpenAdmin\Admin\Grid;
use OpenAdmin\Admin\Show;
use App\Models\PublicSubcategory;

class PublicSubcategoryController extends AdminController
{
    /**
     * Título do recurso.
     *
     * @var string
     */
    protected $title = 'Subcategorias Públicas';

    /**
     * Constrói o grid.
     *
     * @return Grid
     */
    protected function grid()
    {
        $grid = new Grid(new PublicSubcategory);

        $grid->column('id', 'ID')->sortable();
        $grid->column('category.name', 'Categoria'); // Relacionamento com categoria
        $grid->column('name', 'Nome da Subcategoria');
        $grid->column('created_at', 'Criado em')->display(function ($value) {
            return \Carbon\Carbon::parse($value)->format('d/m/Y H:i:s');
        });
        $grid->column('updated_at', 'Atualizado em')->display(function ($value) {
            return \Carbon\Carbon::parse($value)->format('d/m/Y H:i:s');
        });

        return $grid;
    }

    /**
     * Constrói o formulário.
     *
     * @return Form
     */
    protected function form()
    {
        $form = new Form(new PublicSubcategory);

        $form->select('category_id', 'Categoria')->options(
            \App\Models\PublicCategory::pluck('name', 'id')
        )->rules('required');
        $form->text('name', 'Nome')->rules('required|min:3|max:100');

        return $form;
    }

    /**
     * Constrói a visão de detalhes.
     *
     * @param mixed $id
     * @return Show
     */
    protected function detail($id)
    {
        $show = new Show(PublicSubcategory::findOrFail($id));

        $show->field('id', 'ID');
        $show->field('category.name', 'Categoria');
        $show->field('name', 'Nome');
        $show->field('created_at', 'Criado em')->as(function ($value) {
            return \Carbon\Carbon::parse($value)->format('d/m/Y H:i:s');
        });
        $show->field('updated_at', 'Atualizado em')->as(function ($value) {
            return \Carbon\Carbon::parse($value)->format('d/m/Y H:i:s');
        });

        return $show;
    }
}
