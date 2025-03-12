<?php

namespace App\Admin\Controllers;

use OpenAdmin\Admin\Controllers\AdminController;
use OpenAdmin\Admin\Form;
use OpenAdmin\Admin\Grid;
use OpenAdmin\Admin\Show;
use App\Models\BfcReport;
use App\Models\Partner;

class BfcReportController extends AdminController
{
    protected $title = 'Reportagens BFC';

    protected function grid()
    {
        $grid = new Grid(new BfcReport);

        $grid->column('id', __('ID'))->sortable();
        $grid->column('name', 'Nome');
        $grid->column('artwork', 'Arte')->image();
        $grid->column('mini_description', 'Mini Descrição')->limit(50);
        $grid->column('original_link', 'Link Original')->link();
        $grid->column('price', 'Preço')->sortable()->display(function ($value) {
            return 'R$ ' . number_format($value, 2, ',', '.');
        });
        $grid->column('partners_ids', 'Parceiros Mencionados')->display(function ($value) {
            $ids = json_decode($value, true) ?: [];
            return !empty($ids) ? implode(', ', Partner::whereIn('id', $ids)->pluck('name')->toArray()) : '-';
        });
        $grid->column('published_at', 'Data de Publicação')->display(function ($value) {
            return $value ? \Carbon\Carbon::parse($value)->format('d/m/Y H:i:s') : 'Não publicado';
        });
        $grid->column('country', 'País');
        $grid->column('city', 'Cidade');
        $grid->column('publish', 'Publicado')->switch();
        $grid->column('created_at', __('Criado em'))->display(function ($value) {
            return \Carbon\Carbon::parse($value)->format('d/m/Y H:i:s');
        });

        return $grid;
    }

    protected function detail($id)
    {
        $show = new Show(BfcReport::findOrFail($id));

        $show->field('id', __('ID'));
        $show->field('name', 'Nome');
        $show->field('artwork', 'Arte')->image();
        $show->field('mini_description', 'Mini Descrição');
        $show->field('original_link', 'Link Original');
        $show->field('price', 'Preço')->as(function ($value) {
            return 'R$ ' . number_format($value, 2, ',', '.');
        });
        $show->field('partner_ids', 'Parceiros Mencionados')->as(function ($value) {
            return Partner::whereIn('id', $value)->pluck('name')->implode(', ');
        });
        $show->field('published_at', 'Data de Publicação')->as(function ($value) {
            return $value ? \Carbon\Carbon::parse($value)->format('d/m/Y H:i:s') : 'Não publicado';
        });
        $show->field('country', 'País');
        $show->field('city', 'Cidade');
        $show->field('publish', 'Publicado');
        $show->field('created_at', __('Criado em'))->as(function ($value) {
            return \Carbon\Carbon::parse($value)->format('d/m/Y H:i:s');
        });

        return $show;
    }

    protected function form()
    {
        $form = new Form(new BfcReport);

        $form->display('id', __('ID'));
        $form->text('name', 'Nome')->rules('required|min:3|max:100');
        $form->image('artwork', 'Arte')->uniqueName()->removable();
        $form->textarea('mini_description', 'Mini Descrição')->rules('required|max:255');
        $form->url('original_link', 'Link Original')->rules('required|url');
        $form->decimal('price', 'Preço')->rules('required|min:0');
        $form->multipleSelect('partner_ids', 'Parceiros Mencionados')->options(Partner::all()->pluck('name', 'id'));
        $form->datetime('published_at', 'Data de Publicação')->format('YYYY-MM-DD HH:mm:ss');
        $form->text('country', 'País')->rules('required|max:100');
        $form->text('city', 'Cidade')->rules('required|max:100');
        $form->switch('publish', 'Publicado')->default(false);

        return $form;
    }
}
