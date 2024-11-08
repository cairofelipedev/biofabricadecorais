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
        $grid->column('client_id', 'Cliente')->display(function () {
            return Client::find($this->client_id)->name ?? 'N/A';
        });

        // Coluna "Criado em" com formatação de data brasileira
        $grid->column('created_at', 'Criado em')->display(function ($value) {
            return \Carbon\Carbon::parse($value)->format('d/m/Y H:i');
        });

        $grid->column('certificate', 'Certificado')->display(function ($certificate) {
            if ($certificate) {
                $url = asset('storage/' . $certificate);
                return "<a href='$url' target='_blank' style='color:blue'>Certificado</a>";
            }
            return '';
        });


        // Coluna "1 dia" com o botão para enviar email
        $grid->column('1_dia', '1 dia')->display(function () {
            $clientName = Client::find($this->client_id)->name ?? 'N/A';
            $encodedName = urlencode($clientName);
            $url = route('send-mailgun-email');
            return "<a href='{$url}?nome={$encodedName}' class='btn btn-primary' target='_blank'>Enviar Certificado</a>";
        });

        // Coluna "Atualizado em" com formatação de data brasileira, colocada por último
        $grid->column('updated_at', 'Atualizado em')->display(function ($value) {
            return \Carbon\Carbon::parse($value)->format('d/m/Y H:i');
        });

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
