<?php

namespace App\Admin\Controllers;

use App\Models\Client;
use OpenAdmin\Admin\Controllers\AdminController;
use OpenAdmin\Admin\Form;
use OpenAdmin\Admin\Grid;
use OpenAdmin\Admin\Show;

class ClientController extends AdminController
{
    // Função para renderizar a lista (Grid)
    protected function grid()
    {
        $grid = new Grid(new Client());

        $grid->column('id', 'ID')->sortable();
        $grid->column('name', 'Name');
        $grid->column('email', 'Email');
        $grid->column('number', 'Phone Number');
        $grid->column('type', 'Type');
        $grid->column('status', 'Status');
        $grid->column('origin', 'Origin');
        $grid->column('responsible', 'Responsible');
        $grid->column('created_at');
        $grid->column('updated_at');

        // Filtros
        $grid->filter(function (Grid\Filter $filter) {
            $filter->like('name', 'Name');
            $filter->like('email', 'Email');
            $filter->like('number', 'Phone Number');
            $filter->equal('type', 'Type');
            $filter->equal('status', 'Status');
            $filter->like('origin', 'Origin');
            $filter->like('responsible', 'Responsible');
        });

        return $grid;
    }

    // Função para renderizar o formulário (Form)
    protected function form()
    {
        $form = new Form(new Client());

        $form->text('name', 'Name')->required();
        $form->email('email', 'Email')->required();
        $form->text('number', 'Phone Number')->required();
        $form->select('type', 'Type')->options([
            'regular' => 'Regular',
            'vip' => 'VIP',
        ])->required();
        $form->select('status', 'Status')->options([
            'active' => 'Active',
            'inactive' => 'Inactive',
        ])->required();
        $form->text('origin', 'Origin')->required();
        $form->text('responsible', 'Responsible')->required();

        return $form;
    }

    // Função para exibir detalhes (Show)
    protected function detail($id)
    {
        $show = new Show(Client::findOrFail($id));

        $show->field('id', 'ID');
        $show->field('name', 'Name');
        $show->field('email', 'Email');
        $show->field('number', 'Phone Number');
        $show->field('type', 'Type');
        $show->field('status', 'Status');
        $show->field('origin', 'Origin');
        $show->field('responsible', 'Responsible');
        $show->field('created_at', 'Created At');
        $show->field('updated_at', 'Updated At');

        return $show;
    }
}
