<?php

namespace App\Admin\Controllers;

use OpenAdmin\Admin\Controllers\AdminController;
use OpenAdmin\Admin\Grid;
use OpenAdmin\Admin\Show;
use App\Models\Payment;
use OpenAdmin\Admin\Widgets\Table;

class PagamentosController extends AdminController
{
    /**
     * Title for current resource.
     *
     * @var string
     */
    protected $title = 'Pagamentos';

    /**
     * Make a grid builder.
     *
     * @return Grid
     */
    protected function grid()
    {
        $grid = new Grid(new Payment);
        $grid->disableCreateButton();
        $grid->actions(function ($actions) {
            $actions->disableEdit();
            $actions->disableDelete();
        });
        $grid->column('id', __('ID'))
            ->expand(function ($column) {
                $dados = [
                    $column->qrcode_text,
                    $column->barcode, 
                    $column->boleto_pdf,
                    $column->boleto_png, 
                    $column->data_pagamento, 
                    $column->created_at
                ];
                return new Table(
                    [
                        'Pix Copia', 
                        'Barcode', 
                        'Boleto PDF', 
                        'Boleto PNG', 
                        'Data de pagamento',
                        'Data de criação'
                    ], 
                [$dados]);
            })
            ->sortable();
        $grid->column('status', 'Status')->display(function($value){
            $options = ['PE' => 'PENDENTE', 'PAID' => 'PAGO'];
            return $options[$value];
        });
        $grid->column('type_payment', 'Forma de pagamento')->display(function($value){
            $options = [1 => 'PIX', 2 => 'BOLETO', 3 => 'CARTÃO DE CRÉDITO'];
            return $options[$value];
        });
        $grid->column('value', 'Valor')->display(function($value){
            return 'R$' . number_format($value / 100, 2, ',', '.'); // Dividindo por 100 para converter centavos em reais
        });
        $grid->column('created_at', __('Criado em'))->display(function($value){
            return \Carbon\Carbon::parse($value)->format('d/m/Y H:i:s');
        });
        $grid->column('updated_at', __('Atualizado em'))->display(function($value){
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
        $show = new Show(Payment::findOrFail($id));

        $show->field('id', __('ID'));
        $show->field('status', 'Status')->display(function($value){
            $options = ['PE' => 'PENDENTE', 'PAID' => 'PAGO'];
            return $options[$value];
        });
        $show->field('type_payment', 'Forma de pagamento')->display(function($value){
            $options = [1 => 'PIX', 2 => 'BOLETO', 3 => 'CARTÃO DE CRÉDITO'];
            return $options[$value];
        });
        $show->field('value', 'Valor')->display(function($value){
            return "R$" . $value;
        });
        $show->field('qrcode', 'Pix Copia/Cola');
        $show->field('cart_id', 'Carrinho associado');
        $show->field('order_id', 'ID do pedido na PagSeguro');
        $show->field('reference_id', 'ID de referência');
        $show->field('boleto_pdf', 'Boleto PDF');
        $show->field('boleto_png', 'Boleto PNG');
        $show->field('created_at', __('Criado em'))->display(function($value){
            return \Carbon\Carbon::parse($value)->format('d/m/Y H:i:s');
        });
        $show->field('updated_at', __('Atualizado em'))->display(function($value){
            return \Carbon\Carbon::parse($value)->format('d/m/Y H:i:s');
        });

        return $show;
    }
}
