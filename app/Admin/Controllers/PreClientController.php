<?php

namespace App\Admin\Controllers;

use App\Models\Client;
use OpenAdmin\Admin\Controllers\AdminController;
use OpenAdmin\Admin\Form;
use OpenAdmin\Admin\Grid;
use OpenAdmin\Admin\Show;

class PreClientController extends AdminController
{
    /**
     * Title for current resource.
     *
     * @var string
     */
    protected $title = 'Pré-Clientes';

    protected function grid()
    {
        $grid = new Grid(new Client());

        // Exibir apenas leads com status "pré"
        $grid->model()->where('status', 'pré');

        $grid->column('id', 'ID')->sortable();
        $grid->column('name', 'Nome');
        $grid->column('email', 'Email')->display(function ($email) {
            return empty($email) || strtolower($email) === 'n/a' ? 'não informado' : $email;
        });
        $grid->column('whatsapp', 'WhatsApp')->display(function ($whatsapp) {
            return empty($whatsapp) || strtolower($whatsapp) === 'n/a' ? 'não informado' : $whatsapp;
        });
        // $grid->column('status', 'Status')->sortable();

        // Filtro apenas para leads "pré"
        $grid->filter(function (Grid\Filter $filter) {
            $filter->like('name', 'Nome');
            $filter->like('email', 'Email');
            $filter->like('whatsapp', 'WhatsApp');
        });

        return $grid;
    }

    protected function form()
    {
        $form = new Form(new Client());

        $form->text('name', 'Nome')->required();
        $form->email('email', 'Email')->required();
        $form->text('whatsapp', 'WhatsApp')->required();
        $form->hidden('status')->value('pré'); // Define automaticamente o status como "pré"

        return $form;
    }

    protected function detail($id)
    {
        $show = new Show(Client::findOrFail($id));

        $show->field('id', 'ID');
        $show->field('name', 'Nome');
        $show->field('email', 'Email');
        $show->field('whatsapp', 'WhatsApp');
        $show->field('status', 'Status');
        $show->field('created_at', 'Criado Em');
        $show->field('updated_at', 'Atualizado Em');

        return $show;
    }
}
