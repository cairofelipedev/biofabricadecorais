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

        $this->sendWhatsAppMessage($numeroWhatsapp);

        // Enviar PDF via WhatsApp usando Twilio
        $this->sendWhatsAppMedia($numeroWhatsapp, $pdfUrl);

        return response()->json(['message' => 'PDF enviado via WhatsApp com sucesso!']);
    }

    private function sendWhatsAppMessage($numeroWhatsapp)
    {
        // Configurações do Twilio
        $sid = env('TWILIO_SID');
        $token = env('TWILIO_AUTH_TOKEN');
        $twilio = new Client('ACebf0e74116ba31e92351f24e8fc9cfb5', 'e6cb8bf7a7a6108202daeb76e3c726fb');

        // Enviar mensagem com o link do PDF
        $twilio->messages->create(
            "whatsapp:+$numeroWhatsapp", // O número de destino no formato E.164 com o prefixo "whatsapp:"
            [
                'from' => 'whatsapp:+14155238886',
                'body' => "Aqui está seu certificado personalizado."
            ]
        );
    }

    private function sendWhatsAppMedia($numeroWhatsapp, $pdfUrl)
    {
        // Configurações do Twilio
        $sid = env('TWILIO_SID');
        $token = env('TWILIO_AUTH_TOKEN');
        $twilio = new Client('ACebf0e74116ba31e92351f24e8fc9cfb5', 'e6cb8bf7a7a6108202daeb76e3c726fb');

        // Enviar mensagem com o link do PDF
        $twilio->messages->create(
            "whatsapp:+$numeroWhatsapp", // O número de destino no formato E.164 com o prefixo "whatsapp:"
            [
                'from' => 'whatsapp:+14155238886',
                // 'body' => "Aqui está seu certificado personalizado.",
                'mediaUrl' => [$pdfUrl]
            ]
        );
    }
}
