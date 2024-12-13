<?php

namespace App\Admin\Controllers;

use OpenAdmin\Admin\Controllers\AdminController;
use OpenAdmin\Admin\Form;
use OpenAdmin\Admin\Grid;
use OpenAdmin\Admin\Show;
use App\Models\MainType;
use App\Models\Type;

class TypeController extends AdminController
{
    /**
     * Título do recurso.
     *
     * @var string
     */
    protected $title = 'Subcategorias';

    /**
     * Constrói o grid.
     *
     * @return Grid
     */
    protected function grid()
    {
        $grid = new Grid(new Type);

        // Eager loading para garantir que o relacionamento 'mainType' seja carregado
        $grid->model()->with('mainType');

        $grid->column('id', __('ID'))->sortable();
        $grid->column('name', 'Nome do Tipo');

        // Exibe o nome da categoria associada ao Tipo de forma correta
        $grid->column('mainType.name', 'Categoria')->display(function ($value) {
            // Aqui usamos a relação 'mainType' e acessamos o nome da categoria diretamente
            return $this->mainType ? $this->mainType->name : 'Nenhuma Categoria';
        });

        // Colunas de data em português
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
        $form = new Form(new Type);

        $form->text('name', 'Nome do Tipo')->rules('required|min:3|max:100');
        
        // Configura o select para escolher o MainType
        $form->select('main_type_id', 'Categoria')
            ->options(MainType::all()->pluck('name', 'id')->toArray()) // Pluck para obter o nome e id
            ->rules('required');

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
        $show = new Show(Type::findOrFail($id));

        $show->field('id', __('ID'));
        $show->field('name', 'Nome do Tipo');

        // Exibe a categoria associada ao Tipo
        $show->field('main_type.name', 'Categoria')->as(function ($value) {
            $mainType = MainType::find($value);
            return $mainType ? $mainType->name : 'Nenhuma Categoria';
        });

        // Campos de data em português
        $show->field('created_at', 'Criado em')->as(function ($value) {
            return \Carbon\Carbon::parse($value)->format('d/m/Y H:i:s');
        });
        $show->field('updated_at', 'Atualizado em')->as(function ($value) {
            return \Carbon\Carbon::parse($value)->format('d/m/Y H:i:s');
        });

        return $show;
    }
}
