<?php

namespace App\Services;

use Exception;
use GuzzleHttp\Client;
use GuzzleHttp\Exception\RequestException;
use GuzzleHttp\Exception\ClientException;
use GuzzleHttp\Exception\ServerException;
use GuzzleHttp\Exception\ConnectException;

use function PHPUnit\Framework\throwException;

class PagSeguroService
{
    private $key;
    private $url;

    public function __construct()
    {
        $this->key = env('PAGSEGURO_KEY');
        $this->url = env('PAGSEGURO_ENDPOINT');
    }

    public function criarPedido($data)
    {

        try {
            $client = self::getClient();
            $response = $client->request('POST', $this->url . 'orders', [
                'json' => $data, //self::getBody($data),
                'headers' => $this->getHeaders()
            ]);
            return json_decode($response->getBody());
        } catch (ClientException | ServerException | ConnectException | RequestException $e) {
            $response = $e->getResponse();
            $errorMessage = $response->getBody()->getContents();
            throw new Exception($errorMessage);
        }
    }

    public function gerarChavePublica()
    {
        try {
            $client = self::getClient();
            $response = $client->request('POST', $this->url . 'public-keys', [
                'json' => ['type' => 'card'],
                'headers' => $this->getHeaders()
            ]);
            return json_decode($response->getBody(), true);
        } catch (ClientException | ServerException | ConnectException | RequestException $e) {
            $response = $e->getResponse();
            $errorMessage = $response->getBody()->getContents();
            throw new Exception($errorMessage);
        }
    }

    private static function getClient()
    {
        return new Client();
    }

    private function getHeaders()
    {
        return [
            'Authorization' => 'Bearer ' . $this->key,
            'accept' => '*/*',
            'content-type' => 'application/json'
        ];
    }

    public function consultarPagamento($chargeId)
    {
        try {
            $client = self::getClient();
            $response = $client->request('GET', $this->url . 'charges/' . $chargeId, [
                'headers' => $this->getHeaders()
            ]);
            return json_decode($response->getBody(), true);
        } catch (ClientException | ServerException | ConnectException | RequestException $e) {
            $response = $e->getResponse();
            $errorMessage = $response ? $response->getBody()->getContents() : $e->getMessage();
            throw new Exception($errorMessage);
        }
    }
}
