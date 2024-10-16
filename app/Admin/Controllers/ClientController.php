<?php

namespace App\Admin\Controllers;

use App\Models\Client;
use OpenAdmin\Admin\Controllers\AdminController;
use OpenAdmin\Admin\Form;
use OpenAdmin\Admin\Grid;
use OpenAdmin\Admin\Show;

class ClientController extends AdminController
{
    /**
     * Title for current resource.
     *
     * @var string
     */
    protected $title = 'Clientes';

    /**
     * Make a grid builder.
     *
     * @return Grid
     */
    protected function grid()
    {
        $grid = new Grid(new Client());

        $grid->column('id', 'ID')->sortable();
        $grid->column('name', 'Nome');
        $grid->column('email', 'Email');
        $grid->column('cpf_cnpj', 'CPF/CNPJ');
        $grid->column('country', 'País');
        $grid->column('region_code', 'Estado');
        $grid->column('city', 'Cidade');
        $grid->column('locality', 'Localidade');
        $grid->column('street', 'Rua');
        $grid->column('number', 'Número de Telefone');
        $grid->column('complement', 'Complemento');
        $grid->column('postal_code', 'CEP');
        $grid->column('type', 'Tipo')->display(function ($type) {
            return $this->mapType($type);
        });
        $grid->column('status', 'Status');
        $grid->column('origin', 'Origem');
        $grid->column('responsible', 'Responsável');
        $grid->column('created_at', 'Criado Em');
        $grid->column('updated_at', 'Atualizado Em');

        // Filtros
        $grid->filter(function (Grid\Filter $filter) {
            $filter->like('name', 'Nome');
            $filter->like('email', 'Email');
            $filter->like('number', 'Número de Telefone');
            $filter->like('cpf_cnpj', 'CPF/CNPJ');
            $filter->equal('type', 'Tipo')->select([
                '1' => 'Bioturista',
                '2' => 'Cliente da Loja',
                '3' => 'Biotutor'
            ]);
            $filter->equal('status', 'Status');
            $filter->like('origin', 'Origem');
            $filter->like('responsible', 'Responsável');
        });

        return $grid;
    }

    // Função para renderizar o formulário (Form)
    protected function form()
    {
        $form = new Form(new Client());

        $form->text('name', 'Nome')->required();
        $form->email('email', 'Email')->required();
        $form->select('type', 'Tipo')->options([
            '1' => 'Bioturista',
            '2' => 'Cliente da Loja',
            '3' => 'Biotutor',
        ])->required();
        $form->text('cpf_cnpj', 'CPF/CNPJ')->required();
        $form->text('country', 'País')->required();
        $form->text('city', 'Cidade')->required();
        $form->text('region_code', 'Estado')->required();
        $form->text('locality', 'Localidade')->required();
        $form->text('street', 'Rua')->required();
        $form->text('complement', 'Complemento');
        $form->text('number', 'Endereço')->required();
        $form->text('postal_code', 'CEP')->required();
        $form->select('status', 'Status')->options([
            'active' => 'Ativo',
            'inactive' => 'Inativo',
        ])->required();
        $form->text('origin', 'Origem')->required();
        $form->text('responsible', 'Responsável')->required();

        return $form;
    }

    // Função para exibir detalhes (Show)
    protected function detail($id)
    {
        $show = new Show(Client::findOrFail($id));

        $show->field('id', 'ID');
        $show->field('name', 'Nome');
        $show->field('email', 'Email');
        $show->field('number', 'Número de Telefone');
        $show->field('cpf_cnpj', 'CPF/CNPJ');
        $show->field('street', 'Rua');
        $show->field('complement', 'Complemento');
        $show->field('locality', 'Localidade');
        $show->field('city', 'Cidade');
        $show->field('region_code', 'Estado');
        $show->field('country', 'País');
        $show->field('postal_code', 'CEP');
        $show->field('type', 'Tipo');
        $show->field('status', 'Status');
        $show->field('origin', 'Origem');
        $show->field('responsible', 'Responsável');
        $show->field('created_at', 'Criado Em');
        $show->field('updated_at', 'Atualizado Em');

        return $show;
    }
}
