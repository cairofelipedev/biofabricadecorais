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

        // $grid->column('certificate', 'Certificado')->display(function ($certificate) {
        //     if ($certificate) {
        //         $url = asset('storage/' . $certificate);
        //         return "<a href='$url' target='_blank' style='color:blue'>Certificado</a>";
        //     }
        //     return '';
        // });


        // Coluna "1 dia" com o botão para enviar email
        // Coluna "1 dia" com o botão para enviar email usando o ID da jornada
        $grid->column('1_dia', 'Email 1')->display(function () {
            $journeyId = $this->id; // Pega o ID da jornada
            $email = $this->client->email;
            $url = route('send-mailgun-email'); // Rota do endpoint
            $buttonText = $this->email_sent_at ? 'Reenviar Email 1' : 'Enviar Email 1';

            return "<button class='btn btn-primary send-email' data-url='{$url}?id={$journeyId}&email={$email}'>{$buttonText}</button>";
        });



        $grid->column('email_sent', 'Email 1 enviado')->display(function () {
            if ($this->email_sent_at) {
                $formattedDate = \Carbon\Carbon::parse($this->email_sent_at)->format('d/m/Y H:i');
                return "<span style='color:green;'>&#10004; {$formattedDate}</span>"; // Ícone de checkbox verde com a data
            }
            return "<span style='color:gray;'>&#10008; Não enviado</span>"; // Ícone de "X" cinza com mensagem
        });

        $grid->column('lote', 'Lote');

        $grid->column('enviar_email_1', 'Email 2')->display(function () {
            $url = route('send-first-email', ['id' => $this->id]);
            $label = $this->email_sent_at_1 ? 'Reenviar Email 2' : 'Enviar Email 2';
            return "<a href='{$url}' target='_blank' class='btn btn-primary'>{$label}</a>";
        });

        $grid->column('email_sent_at_1', 'Email 2 enviado')->display(function ($value) {
            if ($value) {
                $formattedDate = \Carbon\Carbon::parse($this->email_sent_at_1)->format('d/m/Y H:i');
                return "<span style='color:green;'>&#10004; {$formattedDate}</span>";
            }
            return "<span style='color:gray;'>&#x2718;</span> Não enviado";
        });

        $grid->column('enviar_email_1', 'Email 3')->display(function () {
            $url = route('send-first-email', ['id' => $this->id]);
            $label = $this->email_sent_at_1 ? 'Reenviar Email 2' : 'Enviar Email 2';
            return "<a href='{$url}' target='_blank' class='btn btn-primary'>{$label}</a>";
        });

        $grid->column('email_sent_at_1', 'Email 3 enviado')->display(function ($value) {
            if ($value) {
                $formattedDate = \Carbon\Carbon::parse($this->email_sent_at_1)->format('d/m/Y H:i');
                return "<span style='color:green;'>&#10004; {$formattedDate}</span>";
            }
            return "<span style='color:gray;'>&#x2718;</span> Não enviado";
        });

        $grid->column('enviar_email_1', 'Email 4')->display(function () {
            $url = route('send-first-email', ['id' => $this->id]);
            $label = $this->email_sent_at_1 ? 'Reenviar Email 2' : 'Enviar Email 2';
            return "<a href='{$url}' target='_blank' class='btn btn-primary'>{$label}</a>";
        });

        $grid->column('email_sent_at_1', 'Email 4 enviado')->display(function ($value) {
            if ($value) {
                $formattedDate = \Carbon\Carbon::parse($this->email_sent_at_1)->format('d/m/Y H:i');
                return "<span style='color:green;'>&#10004; {$formattedDate}</span>";
            }
            return "<span style='color:gray;'>&#x2718;</span> Não enviado";
        });

        $grid->column('enviar_email_1', 'Email 5')->display(function () {
            $url = route('send-first-email', ['id' => $this->id]);
            $label = $this->email_sent_at_1 ? 'Reenviar Email 2' : 'Enviar Email 2';
            return "<a href='{$url}' target='_blank' class='btn btn-primary'>{$label}</a>";
        });

        $grid->column('email_sent_at_1', 'Email 5 enviado')->display(function ($value) {
            if ($value) {
                $formattedDate = \Carbon\Carbon::parse($this->email_sent_at_1)->format('d/m/Y H:i');
                return "<span style='color:green;'>&#10004; {$formattedDate}</span>";
            }
            return "<span style='color:gray;'>&#x2718;</span> Não enviado";
        });

        $grid->column('enviar_email_1', 'Email 6')->display(function () {
            $url = route('send-first-email', ['id' => $this->id]);
            $label = $this->email_sent_at_1 ? 'Reenviar Email 2' : 'Enviar Email 2';
            return "<a href='{$url}' target='_blank' class='btn btn-primary'>{$label}</a>";
        });

        $grid->column('email_sent_at_1', 'Email 6 enviado')->display(function ($value) {
            if ($value) {
                $formattedDate = \Carbon\Carbon::parse($this->email_sent_at_1)->format('d/m/Y H:i');
                return "<span style='color:green;'>&#10004; {$formattedDate}</span>";
            }
            return "<span style='color:gray;'>&#x2718;</span> Não enviado";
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

        $form->display('id', __('ID'));
        $form->select('client_id', 'Cliente')
            ->options(Client::pluck('name', 'id'))
            ->rules('required')
            ->help('Selecione o cliente associado à jornada.');

        $form->text('lote', 'Lote');

        // Campos de imagem para cada email (1 a 6)
        for ($i = 1; $i <= 6; $i++) {
            $form->image("email{$i}_img", "Imagem do Email {$i}")
                ->uniqueName()
                ->removable()
                ->downloadable()
                ->help("Tamanho máximo: 2MB para a Imagem do Email {$i}");
        }

        // Campos para exibir os timestamps das datas de envio (somente leitura)
        for ($i = 1; $i <= 6; $i++) {
            $form->datetime("email_sent_at_{$i}", "Data de Envio {$i}")
                ->readonly()
                ->help("Data em que o Email {$i} foi enviado.");
        }

        $form->saving(function (Form $form) {
            // Adicione validação extra ou manipulação aqui, se necessário
        });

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
