<?php

namespace App\Admin\Controllers;

use OpenAdmin\Admin\Controllers\AdminController;
use OpenAdmin\Admin\Form;
use OpenAdmin\Admin\Grid;
use OpenAdmin\Admin\Show;
use App\Models\RestorationActivity;
use App\Models\RestorationActivityCategory;
use App\Models\RestorationActivitySubcategory;
use App\Models\User;
use Carbon\Carbon;

class RestorationActivityController extends AdminController
{
    // Título do recurso
    protected $title = 'Atividades de Restauração';

    // Constrói o grid
    protected function grid()
    {
        $grid = new Grid(new RestorationActivity);

        $grid->column('id', 'ID')->sortable();
        $grid->column('category.name', 'Categoria');
        $grid->column('subcategory.name', 'Subcategoria'); // Mostrando o nome da subcategoria, não o ID
        $grid->column('user.name', 'Usuário');
        $grid->column('description', 'Descrição')->limit(50);
        $grid->column('start_date', 'Data de Início')->display(function ($value) {
            return Carbon::parse($value)->format('d/m/Y');
        });
        $grid->column('end_date', 'Data de Fim')->display(function ($value) {
            return $value ? Carbon::parse($value)->format('d/m/Y') : 'Em andamento';
        });
        $grid->column('created_at', 'Criado em')->display(function ($value) {
            return Carbon::parse($value)->format('d/m/Y H:i:s');
        });
        $grid->column('updated_at', 'Atualizado em')->display(function ($value) {
            return Carbon::parse($value)->format('d/m/Y H:i:s');
        });

        return $grid;
    }

    // Constrói o formulário
    protected function form()
    {
        $form = new Form(new RestorationActivity);

        // Carrega categorias para o select
        $form->select('category_id', 'Categoria')
            ->options(RestorationActivityCategory::all()->pluck('name', 'id'))
            ->rules('required');

        // Carrega subcategorias baseadas na categoria selecionada
        $form->text('subcategory_id', 'Subcategoria'); // Campo lote


        // Outros campos
        $form->select('user_id', 'Usuário')
            ->options(User::all()->pluck('name', 'id'))
            ->rules('required');
        $form->textarea('description', 'Descrição')
            ->rules('required|min:10|max:500');
        $form->date('start_date', 'Data de Início')
            ->rules('required|date|before_or_equal:end_date');
        $form->date('end_date', 'Data de Fim')
            ->rules('nullable|date|after_or_equal:start_date');
        $form->text('geolocation', 'Geolocalização')
            ->rules('required|max:255');
        $form->multipleImage('images', 'Imagens')
            ->uniqueName()
            ->removable()
            ->downloadable()
            ->help('Tamanho máximo: 2MB por imagem')
            ->default('[]'); // Valor padrão para o campo

        // Campos novos
        $form->text('type', 'Tipo')->rules('nullable|string|max:255');
        $form->textarea('observations', 'Observações (em inglês)')->rules('nullable|string');
        $form->text('lote', 'Lote')->rules('nullable|string|max:255'); // Campo lote

        $form->saving(function (Form $form) {
            $startDate = Carbon::parse($form->start_date);
            $endDate = $form->end_date ? Carbon::parse($form->end_date) : null;

            if ($endDate && $endDate->lessThan($startDate)) {
                throw new \Exception('A data de fim não pode ser anterior à data de início.');
            }
        });

        return $form;
    }

    // Constrói a visão de detalhes
    protected function detail($id)
    {
        $show = new Show(RestorationActivity::findOrFail($id));

        $show->field('id', 'ID');
        $show->field('category.name', 'Categoria');
        $show->field('subcategory.name', 'Subcategoria');
        $show->field('user.name', 'Usuário');
        $show->field('description', 'Descrição');
        $show->field('start_date', 'Data de Início')->as(function ($value) {
            return Carbon::parse($value)->format('d/m/Y');
        });
        $show->field('end_date', 'Data de Fim')->as(function ($value) {
            return $value ? Carbon::parse($value)->format('d/m/Y') : 'Em andamento';
        });
        $show->field('geolocation', 'Geolocalização');
        $show->field('images', 'Imagens')->image();
        $show->field('type', 'Tipo');
        $show->field('observations', 'Observações');
        $show->field('lote', 'Lote');
        $show->field('created_at', 'Criado em')->as(function ($value) {
            return Carbon::parse($value)->format('d/m/Y H:i:s');
        });
        $show->field('updated_at', 'Atualizado em')->as(function ($value) {
            return Carbon::parse($value)->format('d/m/Y H:i:s');
        });

        return $show;
    }
}
