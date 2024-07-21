<?php

namespace App\Services;

use GuzzleHttp\Client;

class PagSeguroService
{
    private $key;
    private $url;

    public function __construct() {
        $this->key = env('PAGSEGURO_KEY');
        $this->url = env('PAGSEGURO_ENDPOINT');
    }

    public function criarPedido($data){
        $client = self::getClient();
        $response = $client->request('POST', $this->url.'orders', [
            'json' => $data, //self::getBody($data),
            'headers' => $this->getHeaders()
        ]);
        return json_decode($response->getBody());
    }

    private static function getClient(){
        return new Client();
    }

    private function getHeaders(){
        return [
            'Authorization' => 'Bearer '.$this->key,
            'accept' => '*/*',
            'content-type' => 'application/json'
        ];
    }

    private static function getBody($data){
        $jsonString = "{
            \"reference_id\": \"ex-00001\",
            \"customer\": {
                \"name\": \"$data->name\",
                \"email\": \"$data->email\",
                \"tax_id\": \"$data->taxId\",
                \"phones\": [
                    {
                        \"country\": \"55\",
                        \"area\": \"11\",
                        \"number\": \"999999999\",
                        \"type\": \"MOBILE\"
                    }
                ]
            },
            \"items\": [
                {
                    \"reference_id\": \"$data->id\",
                    \"name\": \"$data->name\",
                    \"quantity\": 1,
                    \"unit_amount\": $data->amount
                }
            ],
            \"qr_codes\": [
                {
                    \"amount\": {
                        \"value\": $data->amount
                    }
                }
            ],
            \"shipping\": {
                \"address\": {
                    \"street\": \"Avenida Brigadeiro Faria Lima\",
                    \"number\": \"1384\",
                    \"complement\": \"apto 12\",
                    \"locality\": \"Pinheiros\",
                    \"city\": \"São Paulo\",
                    \"region_code\": \"SP\",
                    \"country\": \"BRA\",
                    \"postal_code\": \"$data->postalCode\"
                }
            },
            \"billing\": {
                \"address\": {
                    \"street\": \"Avenida Brigadeiro Faria Lima\",
                    \"number\": \"1384\",
                    \"complement\": \"apto 12\",
                    \"locality\": \"Pinheiros\",
                    \"city\": \"São Paulo\",
                    \"region_code\": \"SP\",
                    \"country\": \"BRA\",
                    \"postal_code\": \"$data->postalCode\"
                }
            },
            \"notification_urls\": [
                \"$data->notificationUrl\"
            ]
        }";
        return $jsonString;
    }
}
