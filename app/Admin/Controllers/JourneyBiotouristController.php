<?php

namespace App\Admin\Controllers;

use App\Models\JourneyBiotourist;
use App\Models\Client;
use App\Models\Product; // Supondo que os produtos estejam nesse model
use OpenAdmin\Admin\Controllers\AdminController;
use OpenAdmin\Admin\Form;
use OpenAdmin\Admin\Grid;
use OpenAdmin\Admin\Show;

class JourneyBiotouristController extends AdminController
{
    protected $title = 'Jornadas de Bioturistas';

    protected function grid()
    {
        $grid = new Grid(new JourneyBiotourist());

        $grid->column('id', 'ID')->sortable();

        // Nome do cliente
        $grid->column('client_id', 'Cliente')->display(function () {
            return Client::find($this->client_id)->name ?? 'N/A';
        });

        // Experiência (Produto relacionado)
        $grid->column('experience', 'Experiência')->display(function () {
            return Product::find($this->experience)->name ?? 'N/A';
        });

        // Status do envio do email
        $grid->column('send_guide', 'Email Enviado')->display(function ($value) {
            if ($value) {
                return "<span style='color:green;'>&#10004; Enviado</span>";
            }
            return "<span style='color:gray;'>&#10008; Não enviado</span>";
        });

        // Botão para enviar email
        $grid->column('send_email', 'Ações')->display(function () {
            $url = route('send-email-bioturists', ['id' => $this->id]);
            $buttonText = $this->send_guide ? 'Reenviar Jornada' : 'Enviar Jornada';
            return "<a href='{$url}' class='btn btn-primary'>{$buttonText}</a>";
        });

        return $grid;
    }

    protected function form()
    {
        $form = new Form(new JourneyBiotourist());

        $form->display('id', 'ID');

        // Selecionar Cliente
        $form->select('client_id', 'Cliente')
            ->options(Client::pluck('name', 'id'))
            ->rules('required')
            ->help('Selecione o cliente associado à jornada.');

        // Selecionar Experiência (Produto)
        $form->select('experience', 'Experiência')
            ->options(Product::pluck('name', 'id'))
            ->rules('required')
            ->help('Selecione a experiência do bioturista.');

        return $form;
    }

    protected function detail($id)
    {
        $show = new Show(JourneyBiotourist::findOrFail($id));

        $show->field('id', 'ID');
        $show->field('client_id', 'Cliente')->as(function ($clientId) {
            return Client::find($clientId)->name ?? 'N/A';
        });
        $show->field('experience', 'Experiência')->as(function ($experienceId) {
            return Product::find($experienceId)->name ?? 'N/A';
        });
        $show->field('send_guide', 'Email Enviado')->as(function ($value) {
            return $value ? 'Sim' : 'Não';
        });
        $show->field('created_at', 'Criado em');
        $show->field('updated_at', 'Atualizado em');

        return $show;
    }
}
