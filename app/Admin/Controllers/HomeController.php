<?php

namespace App\Admin\Controllers;

use App\Http\Controllers\Controller;
use OpenAdmin\Admin\Admin;
use OpenAdmin\Admin\Controllers\Dashboard;
use OpenAdmin\Admin\Layout\Column;
use OpenAdmin\Admin\Layout\Content;
use OpenAdmin\Admin\Layout\Row;
use App\Models\Product; // Importando o modelo Product
use App\Models\Client; // Importando o modelo Client
use App\Models\Payment; // Importando o modelo Payment
use App\Models\Contact; // Importando o modelo Contact
use Carbon\Carbon;
use OpenAdmin\Admin\Grid; // Importando Grid

class HomeController extends Controller
{
    public function index(Content $content)
    {
        return $content

            ->title('Dashboard')
            ->description('Visão Geral')


            ->row(function (Row $row) {

                // Primeira coluna com a tabela de Produtos
                $row->column(3, function (Column $column) {
                    $column->append('<h4>Produtos</h4>');
                    $column->append($this->renderProductGrid());
                });

                // Segunda coluna com a tabela de Clientes
                $row->column(3, function (Column $column) {
                    $column->append('<h4>Clientes</h4>');
                    $column->append($this->renderClientGrid());
                });

                // Terceira coluna com a tabela de Pagamentos
                $row->column(3, function (Column $column) {
                    $column->append('<h4>Pagamentos</h4>');
                    $column->append($this->renderPaymentGrid());
                });

                // Quarta coluna com a tabela de Contatos
                $row->column(3, function (Column $column) {
                    $column->append('<h4>Prospecção</h4>');
                    $column->append($this->renderContactGrid());
                });
            });
    }

    // Método para renderizar a grid de Produtos
    protected function renderProductGrid()
    {
        $grid = new Grid(new Product());

        $grid->column('id', 'ID')->sortable();
        $grid->column('name', 'Nome do Produto');
        $grid->column('value', 'Valor')->display(function ($value) {
            return 'R$ ' . $value; // Convertendo centavos para reais
        });
        $grid->column('created_at', __('Criado em'))->display(function ($value) {
            return Carbon::parse($value)->format('d/m/Y H:i:s');
        });

        $grid->paginate(10); // Limitando a 5 linhas por página

        return $grid->render(); // Renderizando a tabela de produtos
    }

    // Método para renderizar a grid de Clientes
    protected function renderClientGrid()
    {
        $grid = new Grid(new Client());

        $grid->column('id', 'ID')->sortable();
        $grid->column('name', 'Nome');
        $grid->column('email', 'Email');
        $grid->column('cpf_cnpj', 'CPF/CNPJ');
        $grid->column('created_at', __('Criado em'))->display(function ($value) {
            return Carbon::parse($value)->format('d/m/Y H:i:s');
        });

        $grid->paginate(10); // Limitando a 5 linhas por página

        return $grid->render(); // Renderizando a tabela de clientes
    }

    // Método para renderizar a grid de Pagamentos
    protected function renderPaymentGrid()
    {
        $grid = new Grid(new Payment());

        $grid->column('id', 'ID')->sortable();
        $grid->column('value', 'Valor')->display(function ($value) {
            return 'R$ ' . number_format($value / 100, 2, ',', '.'); // Convertendo centavos para reais
        });

        $grid->column('status', 'Status')->display(function ($value) {
            $options = ['PE' => 'PENDENTE', 'PAID' => 'PAGO'];
            return $options[$value];
        });
        $grid->column('type_payment', 'Forma de pagamento')->display(function ($value) {
            $options = [1 => 'PIX', 2 => 'BOLETO', 3 => 'CARTÃO DE CRÉDITO'];
            return $options[$value];
        });

        // Coluna de data formatada para o padrão brasileiro
        $grid->column('created_at', __('Criado em'))->display(function ($value) {
            return Carbon::parse($value)->format('d/m/Y H:i:s');
        });

        $grid->paginate(10); // Limitando a 5 linhas por página

        return $grid->render(); // Renderizando a tabela de pagamentos
    }

    // Método para renderizar a grid de Contatos
    protected function renderContactGrid()
    {
        $grid = new Grid(new Contact());

        $grid->column('id', 'ID')->sortable();
        $grid->column('name', 'Nome');
        $grid->column('email', 'Email');
        $grid->column('type', 'tipo');
        $grid->column('created_at', __('Criado em'))->display(function ($value) {
            return Carbon::parse($value)->format('d/m/Y H:i:s');
        });

        $grid->paginate(10); // Limitando a 5 linhas por página

        return $grid->render(); // Renderizando a tabela de contatos
    }
}
