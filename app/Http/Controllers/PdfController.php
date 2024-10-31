<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Barryvdh\DomPDF\Facade\Pdf;
use Twilio\Rest\Client;
use Illuminate\Support\Facades\Storage;

class PdfController extends Controller
{
    public function gerarPdf($nome)
    {
        // Dados que serão passados para a view
        $data = [
            'nome' => $nome,
            'dataAtual' => now()->format('d/m/Y') // Passa a data atual no formato desejado
        ];

        // Renderiza a view e gera o PDF
        $pdf = Pdf::loadView('meu_pdf', $data);

        // Retorna o PDF como download
        return $pdf->download('certificado.pdf');
    }

    public function enviarPdfViaWhatsApp($nome, $numeroWhatsapp)
    {
        // Gerar o PDF personalizado
        $data = [
            'nome' => $nome,
            'dataAtual' => now()->format('d/m/Y') // Passa a data atual no formato desejado
        ];

        $pdf = Pdf::loadView('meu_pdf', $data);

        // Salvar o PDF na pasta pública acessível
        $pdfPath = 'certificados/certificado_' . time() . '.pdf';
        Storage::disk('public')->put($pdfPath, $pdf->output());

        // Obter a URL pública do PDF
        $pdfUrl = url('storage/' . $pdfPath);

        // dd($pdfUrl);

        $this->sendWhatsAppMessageOne($numeroWhatsapp);

        // sleep(2);

        // $this->sendWhatsAppMedia($numeroWhatsapp, $pdfUrl);

        // sleep(2);

        // $this->sendWhatsAppMessageTwo($numeroWhatsapp);

        return response()->json(['message' => 'PDF enviado via WhatsApp com sucesso!']);
    }

    private function sendWhatsAppMessageOne($numeroWhatsapp)
    {
        // Configurações do Twilio
        $sid = env('TWILIO_SID');
        $token = env('TWILIO_AUTH_TOKEN');
        $twilio = new Client('AC107e3eb19c3c617954c7dd0e35c02c57', 'bfa602519380c1a272ab651830bddd3a');

        // Enviar mensagem com o link do PDF
        $twilio->messages->create(
            "whatsapp:+$numeroWhatsapp", // O número de destino no formato E.164 com o prefixo "whatsapp:"
            [
                'from' => 'whatsapp:+15557039963',
                "contentSid" => "HX923ac99485343cb45abbb134d27d1922",
                'contentVariables' => json_encode([ // Variáveis do seu template
                    '1' => 'Opção 1',
                    '2' => 'Opção 2'
                    // Adicione mais variáveis conforme necessário
                ])
            ]
        );
    }

    private function sendWhatsAppMedia($numeroWhatsapp, $pdfUrl)
    {
        // Configurações do Twilio
        $sid = env('TWILIO_SID');
        $token = env('TWILIO_AUTH_TOKEN');
        $twilio = new Client('AC107e3eb19c3c617954c7dd0e35c02c57', 'bfa602519380c1a272ab651830bddd3a');

        // Enviar mensagem com o link do PDF
        $twilio->messages->create(
            "whatsapp:+$numeroWhatsapp", // O número de destino no formato E.164 com o prefixo "whatsapp:"
            [
                'from' => 'whatsapp:+15557039963',
                // 'body' => "Aqui está seu certificado personalizado.",
                'mediaUrl' => [$pdfUrl]
            ]
        );
    }

    private function sendWhatsAppMessageTwo($numeroWhatsapp)
    {
        // Configurações do Twilio
        $sid = env('TWILIO_SID');
        $token = env('TWILIO_AUTH_TOKEN');
        $twilio = new Client('AC107e3eb19c3c617954c7dd0e35c02c57', 'bfa602519380c1a272ab651830bddd3a');

        // Enviar mensagem com o link do PDF
        $twilio->messages->create(
            "whatsapp:+$numeroWhatsapp", // O número de destino no formato E.164 com o prefixo "whatsapp:"
            [
                'from' => 'whatsapp:+15557039963',
                'body' => "É uma grande felicidade poder compartilhar o início da sua trajetória com o seu coral adotado. Nos comprometemos a cuidar muito bem dele durante esta jornada! Em 1 semana, te enviaremos mais atualizações deste trabalho. Atenciosamente, *Equipe Biofábrica de Corais* - Mensagem enviada automaticamente pela Plataforma BFC"
            ]
        );
    }
}
