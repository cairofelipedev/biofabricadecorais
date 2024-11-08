<?php

namespace App\Http\Controllers;

use Mailgun\Mailgun;
use Illuminate\Http\Request;

class MailgunController extends Controller
{
    public function sendMail(Request $request)
    {
        // Inicialize o cliente Mailgun
        $mgClient = Mailgun::create('00c7e9292de9fe3179fb37ebf7b92bad-f6fe91d3-e80bb8f0'); // Substitua pela sua chave de API do Mailgun

        // Substitua pelo seu domínio configurado no Mailgun
        $domain = 'sandbox7c6bfc15edf14b359b5db6d703dd2d7b.mailgun.org';

        // URL da imagem que você quer anexar
        $imageUrl = 'https://acainograu.com.br/storage/1730861891.png';

        // Parâmetros da mensagem (substitua pelos valores desejados)
        $params = [
            'from'    => 'Excited User <mailgun@sandbox7c6bfc15edf14b359b5db6d703dd2d7b.mailgun.org>',
            'to'      => 'Destinatario <cairocodespro@gmail.com>',
            'subject' => 'Hello with Image from URL',
            'text'    => 'Testing Mailgun awesomeness with an image from a URL!',
            // Anexo da imagem via URL
            'inline' => [
                [
                    'filePath' => $imageUrl,  // URL da imagem
                    'filename' => 'imagem.png',  // Nome do arquivo que aparecerá no e-mail
                    'contentType' => 'image/png',  // Tipo de conteúdo da imagem
                    'disposition' => 'inline',  // Para exibir a imagem no corpo do e-mail
                ]
            ]
        ];

        try {
            // Envio da mensagem com anexo
            $result = $mgClient->messages()->send($domain, $params);

            return response()->json([
                'message' => 'E-mail enviado com sucesso!',
                'result' => $result
            ], 200);
        } catch (\Exception $e) {
            return response()->json([
                'error' => 'Erro ao enviar e-mail: ' . $e->getMessage()
            ], 500);
        }
    }
}
