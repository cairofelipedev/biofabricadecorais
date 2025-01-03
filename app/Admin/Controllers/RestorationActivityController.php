<?php

namespace App\Admin\Controllers;

use OpenAdmin\Admin\Controllers\AdminController;
use OpenAdmin\Admin\Form;
use OpenAdmin\Admin\Grid;
use OpenAdmin\Admin\Show;
use App\Models\RestorationActivity;
use App\Models\RestorationActivityCategory;
use App\Models\User;
use Illuminate\Support\Facades\Validator;
use Carbon\Carbon;

class RestorationActivityController extends AdminController
{
    /**
     * Título do recurso.
     *
     * @var string
     */
    protected $title = 'Atividades de Restauração';

    /**
     * Constrói o grid.
     *
     * @return Grid
     */
    protected function grid()
    {
        $grid = new Grid(new RestorationActivity);

        $grid->column('id', 'ID')->sortable();
        $grid->column('category.name', 'Categoria');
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

    /**
     * Constrói o formulário.
     *
     * @return Form
     */
    protected function form()
    {
        $form = new Form(new RestorationActivity);

        $form->select('category_id', 'Categoria')
            ->options(RestorationActivityCategory::all()->pluck('name', 'id'))
            ->rules('required');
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
            ->default('[]'); // Define um valor padrão para o campo

        $form->saving(function (Form $form) {
            $startDate = Carbon::parse($form->start_date);
            $endDate = $form->end_date ? Carbon::parse($form->end_date) : null;

            if ($endDate && $endDate->lessThan($startDate)) {
                throw new \Exception('A data de fim não pode ser anterior à data de início.');
            }
        });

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
        $show = new Show(RestorationActivity::findOrFail($id));

        $show->field('id', 'ID');
        $show->field('category.name', 'Categoria');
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
        $show->field('created_at', 'Criado em')->as(function ($value) {
            return Carbon::parse($value)->format('d/m/Y H:i:s');
        });
        $show->field('updated_at', 'Atualizado em')->as(function ($value) {
            return Carbon::parse($value)->format('d/m/Y H:i:s');
        });

        return $show;
    }
}
