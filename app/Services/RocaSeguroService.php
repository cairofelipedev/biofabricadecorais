<?php

namespace App\Services;

use Exception;
use GuzzleHttp\Client;
use GuzzleHttp\Exception\RequestException;
use GuzzleHttp\Exception\ClientException;
use GuzzleHttp\Exception\ServerException;
use GuzzleHttp\Exception\ConnectException;
use Illuminate\Support\Facades\Log;

class RocaSeguroService
{
    private $cartaOferta;
    private $url;

    public function __construct()
    {
        $this->cartaOferta = env('ROCASEGURO_CARTA_OFERTA');
        $this->url = env('ROCASEGURO_ENDPOINT');
    }

    public function criarEvento($data)
    {
        // Adiciona a cartaOferta ao payload
        $data['dados']['cartaOferta'] = $this->cartaOferta;
    
        try {
            $client = self::getClient();
            Log::info('Sending request to RocaSeguro API', ['payload' => $data]); // Log do payload
            $response = $client->request('POST', $this->url . '/seguroAventura/evento', [
                'json' => $data
            ]);
            Log::info('Response from RocaSeguro API', ['response' => $response->getBody()->getContents()]); // Log da resposta
            return json_decode($response->getBody());
        } catch (ClientException | ServerException | ConnectException | RequestException $e) {
            $response = $e->getResponse();
            $errorMessage = $response ? $response->getBody()->getContents() : $e->getMessage();
            Log::error('Error when calling RocaSeguro API', ['error' => $errorMessage]); // Log do erro
            throw new Exception($errorMessage);
        }
    }

    private static function getClient()
    {
        return new Client();
    }
}
