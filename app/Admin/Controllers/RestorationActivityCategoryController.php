<?php

namespace App\Admin\Controllers;

use OpenAdmin\Admin\Controllers\AdminController;
use OpenAdmin\Admin\Form;
use OpenAdmin\Admin\Grid;
use OpenAdmin\Admin\Show;
use App\Models\RestorationActivityCategory;

class RestorationActivityCategoryController extends AdminController
{
    /**
     * Título do recurso.
     *
     * @var string
     */
    protected $title = 'Categorias de Restauração';

    /**
     * Constrói o grid.
     *
     * @return Grid
     */
    protected function grid()
    {
        $grid = new Grid(new RestorationActivityCategory);

        $grid->column('name', 'Nome da Categoria');
        $grid->column('sector', 'Setor');
        // Colunas de data em formato legível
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
        $form = new Form(new RestorationActivityCategory);

        $form->text('name', 'Nome')->rules('required|min:3|max:100');
        $form->select('sector', 'Setor')->options([
            'Restauracao' => 'Restauração',
            'Comunicacao e marketing' => 'Comunicação e Marketing',
            'Direcao geral' => 'Direção Geral',
            'Pesquisa desenvolvimento e inovacao' => 'Pesquisa, Desenvolvimento e Inovação',
            'Atividades genericas' => 'Atividades Genéricas',
        ])->rules('required');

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
        $show = new Show(RestorationActivityCategory::findOrFail($id));

        $show->field('id', __('ID'));
        $show->field('name', 'Nome');
        $show->field('sector', 'Setor');
        // Campos de data formatados
        $show->field('created_at', 'Criado em')->as(function ($value) {
            return \Carbon\Carbon::parse($value)->format('d/m/Y H:i:s');
        });
        $show->field('updated_at', 'Atualizado em')->as(function ($value) {
            return \Carbon\Carbon::parse($value)->format('d/m/Y H:i:s');
        });

        return $show;
    }
}
