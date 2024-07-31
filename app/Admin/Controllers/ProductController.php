<?php

namespace App\Admin\Controllers;

use OpenAdmin\Admin\Controllers\AdminController;
use OpenAdmin\Admin\Form;
use OpenAdmin\Admin\Grid;
use OpenAdmin\Admin\Show;
use App\Models\Product;
use Illuminate\Support\Facades\Validator;

class ProductController extends AdminController
{
    /**
     * Title for current resource.
     *
     * @var string
     */
    protected $title = 'Produtos';

    /**
     * Make a grid builder.
     *
     * @return Grid
     */
    protected function grid()
    {
        $grid = new Grid(new Product);

        $grid->column('id', __('ID'))->sortable();
        $grid->column('name', 'Nome');
        $grid->column('type', 'Tipo de produto')->display(function($value){
            $options = ["" => "Selecione um item", 1 => 'Reserva', 2 => 'Loja', 3 => 'Adoção'];
            return $options[$value];
        });
        $grid->column('value', 'Valor')->display(function($value){
            return "R$" . $value;
        });
        $grid->column('created_at', __('Created at'))->display(function($value){
            return \Carbon\Carbon::parse($value)->format('d/m/Y H:i:s');
        });
        $grid->column('updated_at', __('Updated at'))->display(function($value){
            return \Carbon\Carbon::parse($value)->format('d/m/Y H:i:s');
        });

        return $grid;
    }

    /**
     * Make a show builder.
     *
     * @param mixed   $id
     * @return Show
     */
    protected function detail($id)
    {
        $show = new Show(Product::findOrFail($id));

        $show->field('id', __('ID'));
        $show->field('created_at', __('Data de criação'))->as(function ($value) {
            return \Carbon\Carbon::parse($value)->format('d/m/Y H:i:s');
        });
        $show->field('updated_at', __('Data de atualização'))->as(function ($value) {
            return \Carbon\Carbon::parse($value)->format('d/m/Y H:i:s');
        });

        return $show;
    }

    /**
     * Make a form builder.
     *
     * @return Form
     */
    protected function form()
    {
        $form = new Form(new Product);

        $form->display('id', __('ID'));
        $form->text('name', 'Nome do produto')->rules('required|min:6|max:100');
        $form->currency("value", "Valor do produto")->symbol('R$')->rules('required');
        $form->select('type','Tipo de produto')
            ->options(["" => "Selecione um item", 1 => 'Reserva', 2 => 'Loja', 3 => 'Adoção'])
            ->default("")
            ->rules('required')
            ->attribute('id', 'type-product');
        $form->textarea("description", 'Descrição do produto')->rows(10)->rules('required|');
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
                // Redireciona de volta com mensagens de erro
                return back()->withInput()->withErrors($validator);
            }
        });

        return $form;
    }
}
