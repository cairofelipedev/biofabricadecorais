<?php

namespace App\Admin\Controllers;

use App\Models\Journey;
use App\Models\Client;
use OpenAdmin\Admin\Controllers\AdminController;
use OpenAdmin\Admin\Form;
use OpenAdmin\Admin\Grid;
use OpenAdmin\Admin\Show;

class JourneyController extends AdminController
{
    /**
     * Title for current resource.
     *
     * @var string
     */
    protected $title = 'Jornadas';

    protected function grid()
    {
        $grid = new Grid(new Journey());

        $grid->column('id', 'ID')->sortable();
        $grid->column('client_id', 'Cliente')->display(function ($clientId) {
            return Client::find($clientId)->name ?? 'N/A';
        });
        $grid->column('created_at', 'Criado em');
        $grid->column('updated_at', 'Atualizado em');

        // Coluna para Certificado com ícone de download
        $grid->column('certificate', 'Certificado')->display(function ($certificate) {
            if ($certificate) {
                $url = asset('storage/' . $certificate);
                return "<a href='$url' target='_blank' style='color:blue'>Certificado</a>";
            }
            return '';
        });

        // Colunas com ícones do WhatsApp para cada período
        $dias = [1, 15, 90, 180, 270, 360];
        foreach ($dias as $dia) {
            $grid->column("{$dia}_dias", "{$dia} dias")->display(function () {
                return 'WhatsApp';
            });
        }


        return $grid;
    }

    // Função para renderizar o formulário (Form)
    protected function form()
    {
        $form = new Form(new Journey());

        $form->select('client_id', 'Cliente')->options(Client::pluck('name', 'id'))->required();

        return $form;
    }

    // Função para exibir detalhes (Show)
    protected function detail($id)
    {
        $show = new Show(Journey::findOrFail($id));

        $show->field('id', 'ID');
        $show->field('client_id', 'Cliente')->as(function ($clientId) {
            return Client::find($clientId)->name ?? 'N/A';
        });
        $show->field('created_at', 'Criado em');
        $show->field('updated_at', 'Atualizado em');

        return $show;
    }
}
