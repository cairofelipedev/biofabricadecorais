<?php

namespace App\Http\Controllers;
use GuzzleHttp\Client;
use Illuminate\Http\Request;
use App\Models\Booking;
use App\Models\Product;
use Illuminate\Support\Facades\Log;
class BookingController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        //
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $booking = new Booking();
        
        $booking->schedule_product_id = $request->schedule_product_id;
        $booking->save();
        return $booking;
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }

    public function pagar(Request $request){
        
        $endpoint = env('PAGSEGURO_ENDPOINT');
        $key = env('PAGSEGURO_KEY');
        // return response(['message' => $request->product_id]);
        $product = Product::find($request->product_id);
        $client = new Client();
        $name = "Jose da Silva";
        $email = "email@test.com";
        $taxId = "12345678909";
        $amount = (float) $product->value * 100;
        $x = (int) $amount;
        $postalCode = "01452002";
        $notificationUrl = "https://meusite.com/notificacoes";

        $jsonString = "{
                    \"reference_id\": \"ex-00001\",
                    \"customer\": {
                        \"name\": \"$name\",
                        \"email\": \"$email\",
                        \"tax_id\": \"$taxId\",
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
                            \"reference_id\": \"$product->id\",
                            \"name\": \"$product->name\",
                            \"quantity\": 1,
                            \"unit_amount\": $x
                        }
                    ],
                    \"qr_codes\": [
                        {
                            \"amount\": {
                                \"value\": $x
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
                            \"postal_code\": \"$postalCode\"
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
                            \"postal_code\": \"$postalCode\"
                        }
                    },
                    \"notification_urls\": [
                        \"$notificationUrl\"
                    ]
                }";
        $response = $client->request('POST', $endpoint.'orders', [
            // 'body' => '{"reference_id":"ex-00001","customer":{"name":"Jose da Silva","email":"email@test.com","tax_id":"12345678909","phones":[{"country":"55","area":"11","number":"999999999","type":"MOBILE"}]},"items":[{"reference_id":"referencia do item","name":"nome do item","quantity":1,"unit_amount":500}],"qr_codes":[{"amount":{"value":500}}],"shipping":{"address":{"street":"Avenida Brigadeiro Faria Lima","number":"1384","complement":"apto 12","locality":"Pinheiros","city":"São Paulo","region_code":"SP","country":"BRA","postal_code":"01452002"}},"billing":{"address":{"street":"Avenida Brigadeiro Faria Lima","number":"1384","complement":"apto 12","locality":"Pinheiros","city":"São Paulo","region_code":"SP","country":"BRA","postal_code":"01452002"}},"notification_urls":["https://meusite.com/notificacoes"]}',
            'body' => $jsonString,
            'headers' => [
              'Authorization' => 'Bearer '.$key,
              'accept' => '*/*',
              'content-type' => 'application/json',
            ],
          ]);
          echo $response->getBody();
        // $response = $client->request('POST', $endpoint.'orders', [
        //     'headers' => [
        //         'Authorization' => 'Bearer ' . $key,
        //         'Content-Type' => 'application/json',
        //     ],
        //     'json' => [
        //         $request->post()
        //     ]]);

        // $body = $response->getBody();
        // $data = json_decode($body, true);
        return response(["response"=>$response->getBody()]);
    }
}
