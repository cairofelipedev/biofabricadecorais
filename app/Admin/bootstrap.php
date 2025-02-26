<?php

use OpenAdmin\Admin\Admin;

/**
 * Open-admin - admin builder based on Laravel.
 * @author z-song <https://github.com/z-song>
 *
 * Bootstraper for Admin.
 *
 * Here you can remove builtin form field:
 * OpenAdmin\Admin\Form::forget(['map', 'editor']);
 *
 * Or extend custom form field:
 * OpenAdmin\Admin\Form::extend('php', PHPEditor::class);
 *
 * Or require js and css assets:
 * Admin::css('/packages/prettydocs/css/styles.css');
 * Admin::js('/packages/prettydocs/js/main.js');
 *
 */

OpenAdmin\Admin\Form::forget(['editor']);
Admin::css('/css/admin.css');
Admin::favicon('/iconbfc.png');

Admin::script("
    document.addEventListener('DOMContentLoaded', function () {
        document.querySelectorAll('.send-email').forEach(button => {
            button.addEventListener('click', function () {
                let url = this.getAttribute('data-url');

                fetch(url, { method: 'GET' })
                    .then(response => response.json())
                    .then(data => {
                        if (data.message) {
                            alert('E-mail enviado com sucesso!');
                            location.reload(); // Recarrega a página após sucesso
                        } else {
                            alert('Erro ao enviar o e-mail.');
                        }
                    })
                    .catch(error => {
                        alert('Erro ao enviar e-mail: ' + error);
                    });
            });
        });
    });
");

Admin::script("
    document.addEventListener('DOMContentLoaded', function () {
        document.querySelectorAll('.convert-to-client').forEach(button => {
            button.addEventListener('click', function () {
                let url = this.getAttribute('data-url');

                fetch(url, { method: 'GET' })
                    .then(response => response.json())
                    .then(data => {
                        if (data.success) {
                            window.location.href = '/admin/pre-clientes'; // Redireciona para a página de pré-clientes
                        } else {
                            alert('Erro ao converter para pré-cliente.');
                        }
                    })
                    .catch(error => {
                        alert('Erro na requisição: ' + error);
                    });
            });
        });
    });
");
