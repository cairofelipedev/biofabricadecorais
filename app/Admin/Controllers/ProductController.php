<?php

namespace App\Admin\Controllers;

use OpenAdmin\Admin\Controllers\AdminController;
use OpenAdmin\Admin\Form;
use OpenAdmin\Admin\Grid;
use OpenAdmin\Admin\Show;
use App\Models\Product;
use App\Models\Type;
use Illuminate\Support\Facades\Validator;

class ProductController extends AdminController
{
    protected $title = 'Produtos';

    protected function grid()
    {
        $grid = new Grid(new Product);

        $grid->column('id', __('ID'))->sortable();
        $grid->column('name', 'Nome');
        $grid->column('type', 'Tipo de produto')->display(function ($typeId) {
            return Type::find($typeId)->name ?? '-';
        });

        $grid->column('value', 'Valor')->display(function ($value) {
            return "R$" . $value;
        });
        $grid->column('link', 'Link')->display(function ($value) {
            return $value ? '<a href="' . $value . '" target="_blank">Acessar</a>' : '-';
        });
        $grid->column('file', 'Jornada')->display(function ($value) {
            return $value ? '<a href="' . asset("uploads/" . $value) . '" target="_blank">Baixar</a>' : '-';
        });
        $grid->column('publication', 'Publicação')->display(function ($value) {
            return $value ? 'Publicado' : 'Não publicado';
        });
        $grid->column('created_at', __('Criado em'))->display(function ($value) {
            return \Carbon\Carbon::parse($value)->format('d/m/Y H:i:s');
        });
        $grid->column('updated_at', __('Atualizado em'))->display(function ($value) {
            return \Carbon\Carbon::parse($value)->format('d/m/Y H:i:s');
        });

        return $grid;
    }

    protected function detail($id)
    {
        $show = new Show(Product::findOrFail($id));

        $show->field('id', __('ID'));
        $show->field('name', 'Nome');
        $show->field('type', 'Tipo')->as(function ($typeId) {
            return Type::find($typeId)->name ?? '-';
        });
        $show->field('value', 'Valor')->as(function ($value) {
            return "R$" . $value;
        });
        $show->field('link', 'Link')->as(function ($value) {
            return $value ? '<a href="' . $value . '" target="_blank">Acessar</a>' : '-';
        });
        $show->field('file', 'Jornada')->as(function ($value) {
            return $value ? '<a href="' . asset("storage/" . $value) . '" target="_blank">Baixar</a>' : '-';
        });
        $show->field('publication', 'Publicação')->as(function ($value) {
            return $value ? 'Publicado' : 'Não publicado';
        });
        $show->field('created_at', __('Data de criação'))->as(function ($value) {
            return \Carbon\Carbon::parse($value)->format('d/m/Y H:i:s');
        });
        $show->field('updated_at', __('Data de atualização'))->as(function ($value) {
            return \Carbon\Carbon::parse($value)->format('d/m/Y H:i:s');
        });

        return $show;
    }

    protected function form()
    {
        $form = new Form(new Product);

        $form->display('id', __('ID'));
        $form->text('name', 'Nome do produto')->rules('required|min:6|max:100');
        $form->currency("value", "Valor do produto")->symbol('R$')->rules('required');
        $form->select('type', 'Tipo de produto')
            ->options(Type::pluck('name', 'id')->toArray())
            ->rules('required')
            ->attribute('id', 'type-product');
        $form->textarea("description", 'Descrição do produto')->rows(10)->rules('required');
        $form->text('link', 'Link do produto')->rules('nullable|url')->help('URL do produto');
        $form->image('img', 'Imagem principal')
            ->uniqueName()
            ->removable()
            ->downloadable()
            ->help('Tamanho máximo: 2MB');
        $form->multipleImage('images', 'Imagens')
            ->uniqueName()
            ->removable()
            ->downloadable()
            ->help('Tamanho máximo: 2MB por imagem');
        $form->file('file', 'Jornada')
            ->uniqueName()
            ->removable()
            ->downloadable()
            ->help('Faça upload de um arquivo. Tamanho máximo: 2MB')
            ->rules('nullable|file|max:2048');
        $form->switch('publication', 'Publicação')->default(0);

        $form->saving(function (Form $form) {
            $floatValue = floatval($form->value);
            $validator = Validator::make(
                ['value' => $floatValue],
                ['value' => 'numeric|min:0'],
                [
                    'numeric' => 'O valor deve ser um número.',
                    'min' => 'O valor não pode ser menor que zero.',
                ]
            );

            if ($validator->fails()) {
                return back()->withInput()->withErrors($validator);
            }
        });

        return $form;
    }
}
