<?php

namespace App\Http\Controllers;

use App\Models\Client;
use App\Models\Journey;
use App\Models\JourneyBiotourist;
use App\Models\Partner;
use App\Models\Product;
use Mailgun\Mailgun;
use Illuminate\Http\Request;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Support\Facades\Storage;

class MailgunController extends Controller
{
    public function sendMail(Request $request)
    {
        $email = $request->query('email');
        $journeyId = $request->query('id'); // Recupera o ID da jornada

        // Busca a jornada pelo ID
        $journey = Journey::find($journeyId);

        if (!$journey) {
            return response()->json(['error' => 'Jornada não encontrada.'], 404);
        }

        // Obtém o nome do cliente associado à jornada
         $clientName = Client::find($journey->client_id)->name ?? 'N/A';
       // $partnerId = Client::find($journey->client_id)->partner_id ?? 'N/A'; // Recupera o partner_id ou usa um valor padrão
        // Agora, em vez de buscar pelo ID da jornada, buscamos o parceiro pelo partner_id do cliente
       // $partner = Partner::find($partnerId); // Busca o parceiro com o partner_id do cliente

        // Se o parceiro for encontrado, pega o caminho do certificado; caso contrário, usa um valor padrão
        //$backgroundImage = $partner ? './uploads/' . $partner->certificate : 'CertificadoA4.jpg';
        $backgroundImage = 'CertificadoA4.jpg';

        $data = [
            'nome' => $clientName,
            'dataAtual' => now()->format('d/m/Y'),
            //'partnerId' => $partnerId,
            'backgroundImage' => public_path('CertificadoA4.jpg'),
        ];

        // Gerar o PDF a partir de uma view (ou você pode gerar com dados dinâmicos)
        $pdf = Pdf::loadView('meu_pdf', $data);

        // Salvar o PDF na pasta pública acessível
        $pdfPath = 'certificados/certificado_' . time() . '.pdf';
        Storage::disk('public')->put($pdfPath, $pdf->output());

        // Obter a URL pública do PDF
        $pdfUrl = url('storage/' . $pdfPath);

        // Inicialize o cliente Mailgun
        $mgClient = Mailgun::create('00c7e9292de9fe3179fb37ebf7b92bad-f6fe91d3-e80bb8f0'); // Substitua pela sua chave de API do Mailgun

        // Substitua pelo seu domínio configurado no Mailgun
        $domain = 'sandbox7c6bfc15edf14b359b5db6d703dd2d7b.mailgun.org';

        // Texto formatado com quebras de parágrafos
        $emailText = "
        Oi, Tudo bem?

        Obrigado por adotar uma das nossas Milleporas. Seu gesto é muito importante para nos ajudar a salvar espécies de corais ameaçadas e impactadas pelos últimos eventos de branqueamento.

        Estamos enviando os seus certificados de adoção em anexo! É uma grande felicidade poder compartilhar o início da sua trajetória com o seu coral adotado. Nos comprometemos a cuidar muito bem dele durante esta jornada!

        Em 1 semana, te enviaremos mais atualizações deste trabalho.

        Atenciosamente, 
        *Equipe Biofábrica de Corais* 

        Mensagem enviada automaticamente pela Plataforma BFC
        ";

        // Parâmetros da mensagem
        $params = [
            'from'    => 'Biofábrica De Corais - Jornada do Programa Adoção de Corais <mailgun@sandbox7c6bfc15edf14b359b5db6d703dd2d7b.mailgun.org>',
            'to' => "Destinatário <cairocodespro@gmail.com>",
            'subject' => 'Parabéns! Você adotou um coral. O nosso muito obrigado!',
            'text'    => $emailText, // O conteúdo com quebras de parágrafo
            // Anexo do PDF
            'attachment' => [
                [
                    'filePath' => storage_path('app/public/' . $pdfPath),  // Caminho completo do PDF salvo
                    'filename' => 'certificado.pdf',  // Nome do arquivo que aparecerá no e-mail
                ]
            ]
        ];

        try {

            $journey->email_sent_at = now(); // Certifique-se de criar a coluna 'email_sent_at'
            $journey->save();

            // Envio da mensagem com o anexo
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

    public function sendFirstEmailWithAttachment(Request $request)
    {
        $journeyId = $request->query('id'); // Recupera o ID da jornada

        // Busca a jornada pelo ID
        $journey = Journey::find($journeyId);

        if (!$journey) {
            return response()->json(['error' => 'Jornada não encontrada.'], 404);
        }

        $clientName = $journey->client->name ?? 'N/A';
        $lote = $journey->lote ?? '0000xxxxx'; // Usa o valor padrão se não estiver definido
        $imagePath = public_path('uploads/' . $journey->email1_img);
        // dd($imagePath);

        // Corpo do e-mail com valores dinâmicos
        $emailBody = "
        Seu coral faz parte do lote {$lote} da mesa de cultivo da Millepora
        Olá {$clientName},
        Tudo bem? Não aguentamos de tanto entusiasmo com o cultivo do seu coral adotado e já
        voltamos mais cedo do que o previsto para te dar notícias sobre o seu bebê coral. 
        Estamos enviando em anexo uma imagem! Que está na mesa de cultivo junto com outros corais do seu lote e, durante os próximos  meses, nós da Biofábrica de Corais iremos te atualizar com mais informações sobre

        Cada mesa de corais é de um lote diferente, sendo identificada pelo número presente no lacre 
        de segurança, como é possível ver na imagem acima. Dessa forma, você receberá 
        atualizações de todo o lote e não somente do seu coral adotado. 
        E agora que você sabe que o seu bebê coral já está em um dos berços da mesa e está sendo 
        bem cuidado em sua jornada de cultivo pelos Biofabricantes, te convidamos a seguir as nossas 
        redes sociais, caso você ainda não siga, para saber das novidades e acompanhar o trabalho 
        da equipe nas atividades de restauração em Porto de Galinhas (Ipojuca, PE).

        Atenciosamente, 
        *Equipe Biofábrica de Corais* 

        Mensagem enviada automaticamente pela Plataforma BFC
    ";

        try {
            // Configuração do envio do e-mail (ajuste de acordo com seu sistema de envio)
            // Inicialize o cliente Mailgun
            $mgClient = Mailgun::create('00c7e9292de9fe3179fb37ebf7b92bad-f6fe91d3-e80bb8f0'); // Substitua pela sua chave de API do Mailgun

            // Substitua pelo seu domínio configurado no Mailgun
            $domain = 'sandbox7c6bfc15edf14b359b5db6d703dd2d7b.mailgun.org';
            $params = [
                'from'    => 'Biofábrica De Corais <mailgun@sandbox7c6bfc15edf14b359b5db6d703dd2d7b.mailgun.org>',
                'to'      => 'Destinatario <cairoofelipe@gmail.com>',
                'subject' => "Seu coral faz parte do lote {$lote} da mesa de cultivo da Millepora",
                'text'    => $emailBody,
                'attachment' => [
                    [
                        'filePath' => $imagePath,
                        'filename' => 'email1_img.jpg'
                    ]
                ]
            ];

            $mgClient->messages()->send($domain, $params);

            // Atualiza a coluna 'email_sent_at_1' com a data/hora atual
            $journey->email_sent_at_1 = now(); // Certifique-se de criar a coluna 'email_sent_at'
            $journey->save();

            return response()->json([
                'message' => 'E-mail enviado com sucesso!',
            ], 200);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Erro ao enviar o e-mail: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function sendEmailBiotourists(Request $request)
    {
        $journeyId = $request->query('id'); // ID da jornada do bioturista

        // Busca a jornada do bioturista pelo ID
        $journey = JourneyBiotourist::find($journeyId);

        if (!$journey) {
            return response()->json(['error' => 'Jornada do bioturista não encontrada.'], 404);
        }

        // Obtém o cliente associado à jornada
        $client = Client::find($journey->client_id);

        if (!$client) {
            return response()->json(['error' => 'Cliente não encontrado.'], 404);
        }

        $clientName = $client->name;
        $email = $client->email;

        // Obtém a experiência do bioturista
        $product = Product::find($journey->experience);

        if (!$product || !$product->file) {
            return response()->json(['error' => 'Arquivo da experiência não encontrado.'], 404);
        }

        // Caminho do arquivo anexo
        $filePath = public_path('uploads/' . $product->file);

        if (!file_exists($filePath)) {
            return response()->json(['error' => 'Arquivo do anexo não encontrado no servidor.'], 404);
        }

        // Caminho do arquivo do produto (imagem de fundo)
        $backgroundImage = public_path('uploads/' . $product->file);

        // Preparar dados para o PDF
        $data = [
            'backgroundImage' => $backgroundImage,
        ];

        // Gerar o PDF usando a view correta
        $pdf = Pdf::loadView('meu_pdf_bioturistas', $data);

        // Salvar o PDF
        $pdfPath = 'certificados/bioturista_' . time() . '.pdf';
        Storage::disk('public')->put($pdfPath, $pdf->output());

        // Texto do e-mail
        $emailText = "
        Oi, {$clientName}, 

        Obrigado pela compra! Segue em anexo o seu pacote de turismo.

        Atenciosamente, 
        *Equipe Biofábrica de Corais* 

        Mensagem enviada automaticamente pela Plataforma BFC
        ";

        // Inicializa o cliente Mailgun
        $mgClient = Mailgun::create('00c7e9292de9fe3179fb37ebf7b92bad-f6fe91d3-e80bb8f0'); // Substitua pela sua chave de API

        // Substitua pelo seu domínio configurado no Mailgun
        $domain = 'sandbox7c6bfc15edf14b359b5db6d703dd2d7b.mailgun.org';

        // Parâmetros do e-mail
        $params = [
            'from'    => 'Biofábrica De Corais <mailgun@sandbox7c6bfc15edf14b359b5db6d703dd2d7b.mailgun.org>',
            'to'      => "{$clientName} <cairocodespro@gmail.com>",
            'subject' => 'Seu pacote de turismo está aqui!',
            'text'    => $emailText,
            'attachment' => [
                [
                    'filePath' => storage_path('app/public/' . $pdfPath),
                    'filename' => 'pacote_turismo.pdf',
                ]
            ]
        ];

        try {
            // Atualiza a coluna send_guide para 1 (enviado)
            $journey->send_guide = 1;
            $journey->save();

            // Envio do e-mail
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
