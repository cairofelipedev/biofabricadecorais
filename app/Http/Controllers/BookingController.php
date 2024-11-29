<?php

namespace App\Http\Controllers;

use DateTime;
use Illuminate\Http\Request;
use App\Models\Booking;
use App\Models\CartsItems;
use App\Models\Carts;
use App\Models\Payment;
use App\Services\PagSeguroService;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Session;
use App\Services\CarrinhoService;
use Carbon\Carbon;
use Inertia\Inertia;

class BookingController extends Controller
{

    protected $carrinhoService;

    public function __construct()
    {
        $this->carrinhoService = new CarrinhoService();
    }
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
    public function create() {}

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

    public function pagar(Request $request)
    {
        $forma_pagamento = $request->type;
        if (!in_array($forma_pagamento, array('1', '2', '3'))) {
            abort(response(["detail" => "Forma de pagamento inválida"], status: 400));
        }
        $validator = Validator::make($request->all(), [
            'cart_id' => ['required', 'integer'],
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'string', 'email', 'max:255'],
            'cpf_cnpj' => ['required', 'string', 'max:14'],
            'address.street' => ['required', 'string', 'max:255'],
            'address.bairro' => ['required', 'string', 'max:255'],
            'address.complement' => ['string', 'max:255'],
            'address.number' => ['required', 'string', 'max:255'],
            'address.city' => ['required', 'string', 'max:255'],
            'address.state' => ['required', 'string', 'max:2'],
            'address.cep' => ['required', 'string', 'max:8'],
        ]);
        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation errors',
                'errors' => $validator->errors(),
            ], 422);
        }
        $session_id = Session::getId();
        $cart_id = $this->getCart($request); //Carts::where('session_id', $session_id)->firstOrFail();
        $products = CartsItems::join('carts', 'carts_items.cart_id', '=', 'carts.id')
            ->join('product', 'carts_items.product_id', '=', 'product.id')
            ->where('carts.session_id', $session_id)
            ->select('product.id', 'product.name', 'carts_items.quantity', 'product.value', 'product.type') // Inclui o type
            ->get();

        $total = 0;
        $array_products = array();
        foreach ($products as $product) {
            $objeto = (object) [
                "name" => $product->name . ' - ' . $product->type . ',' . $product->id,
                "quantity" => $product->quantity ?? 1,
                "unit_amount" => $product->value * 100
            ];
            $total += $product->value * 100;
            array_push($array_products, $objeto);
        }
        $base = $this->getBasePayload($request, $array_products);

        $status = 'PE';

        if ($forma_pagamento == '1') {
            // $data = [
            // "qr_codes" => [
            //     (object) [
            //         "amount" => [
            //             "value" => $total
            //         ],
            //         "expiration_date" => "2024-10-10T20:15:59-03:00"
            //     ]
            // ],
            // ];
            $data = $this->getBodyPix($request, $total);
            $merged = array_merge_recursive($base, $data);
        } else if ($forma_pagamento == '2') {
            $data = $this->getBodyBoleto($request, $total);
            $merged = array_merge_recursive($base, $data);
        } else if ($forma_pagamento == '3') {
            // $validator = Validator::make($request->all(), [
            //     "number" => ['required', 'string', 'max:16'],
            //     "exp_month" => ['required', 'string', 'max:2'],
            //     "exp_year" => ['required', 'string', 'max:4'],
            //     "security_code" => ['required', 'string', 'max:3'],
            // ]);
            // if ($validator->fails()) {
            //     return response()->json([
            //         'success' => false,
            //         'message' => 'Validation errors',
            //         'errors' => $validator->errors(),
            //     ], 422);
            // }
            $data = $this->getBodyCreditCard($request, $total);
            $status = 'PAID';
            $merged = array_merge_recursive($base, $data);
        }
        $data = $merged;
        $pagseguro = new PagSeguroService();
        try {
            $response = $pagseguro->criarPedido($data);
            $payment = $this->criarPaymentInstance($response, $request, $status, $cart_id, $total);
            return response()->json($payment);
        } catch (\Exception $e) {
            return response()->json(json_decode($e->getMessage()), 200);
        }
    }

    private function getBasePayload(Request $request, array $array_products): array
    {
        $base = [
            "reference_id" => "00001",
            "customer" => [
                "name" => $request->name,
                "email" => $request->email,
                "tax_id" => $request->cpf_cnpj,
                // "phones" => [
                //     (object) [
                //         "country" => "55",
                //         "area" => "11",
                //         "number" => "999999999",
                //         "type" => "MOBILE"
                //     ]
                // ]
            ],
            "items" => $array_products,
            "shipping" => (object) [
                "address" => [
                    "street" => $request->address['street'],
                    "number" => $request->address['number'],
                    "complement" => $request->address['complement'] ?? null,
                    "locality" => $request->address['bairro'],
                    "city" => $request->address['city'],
                    "region_code" => $request->address['state'],
                    "country" => "BRA",
                    "postal_code" => $request->address['cep']
                ]
            ],
            "notification_urls" => [
                // env('APP_URL') . '/api/confirmar-pagamento'
                'https://7cbe-2804-25ac-40-1163-7c53-e9b3-4f87-feee.ngrok-free.app/api/confirmar-pagamento'
                // "https://sitenovo.biofabricadecorais.com/api/confirmar-pagamento"
            ]
        ];
        return $base;
    }

    private function getBodyBoleto(Request $request, int $total): array
    {
        $data = [
            "charges" => [
                (object) [
                    "reference_id" => "referencia da cobranca",
                    "description" => "descricao da cobranca",
                    "amount" => (object) [
                        "value" => $total,
                        "currency" => "BRL"
                    ],
                    "payment_method" => (object) [
                        "type" => "BOLETO",
                        "boleto" => (object) [
                            "due_date" => "2024-10-30",
                            "instruction_lines" => (object) [
                                "line_1" => "Pagamento processado para DESC Fatura",
                                "line_2" => "Via PagSeguro"
                            ],
                            "holder" => (object) [
                                "name" => $request->name,
                                "tax_id" => $request->cpf_cnpj,
                                "email" => $request->email,
                                "address" => (object) [
                                    "street" => $request->address['street'],
                                    "number" => $request->address['number'],
                                    "complement" => $request->address['complement'] ?? null,
                                    "locality" => $request->address['bairro'],
                                    "city" => $request->address['city'],
                                    "region_code" => $request->address['state'],
                                    "country" => "BR",
                                    "region" => $request->address['city'],
                                    "postal_code" => $request->address['cep']
                                ]
                            ]
                        ]
                    ]
                ]
            ]
        ];
        return $data;
    }

    private function getBodyCreditCard(Request $request, int $total): array
    {
        $data = [
            "charges" => [
                (object) [
                    "reference_id" => "referencia da cobranca",
                    "description" => "descricao da cobranca",
                    "amount" => (object) [
                        "value" => $total,
                        "currency" => "BRL"
                    ],
                    "payment_method" => (object) [
                        "type" => "CREDIT_CARD",
                        "installments" => 1,
                        "capture" => true,
                        "card" => (object) [
                            "encrypted" => $request->encrypted,

                            // "number" => $request->number,
                            // "exp_month" => $request->exp_month,
                            // "exp_year" => $request->exp_year,
                            // "security_code" => $request->security_code,

                            "store" => false
                        ],
                        "holder" => (object) [
                            "name" => $request->name,
                            "tax_id" => $request->cpf_cnpj
                        ],
                    ]
                ]
            ]
        ];
        return $data;
    }

    private function getBodyPix(Request $request, int $total): array
    {
        $expiration_date = Carbon::tomorrow()->format('Y-m-d\TH:i:s') . '-03:00'; // um dia além da data atual com o fuso horário
        $data = [
            "qr_codes" => [
                (object) [
                    "amount" => [
                        "value" => $total
                    ],
                    "expiration_date" => $expiration_date
                ]
            ]
        ];
        return $data;
    }

    private function criarPaymentInstance(object $response, Request $request, string $status, Carts $cart_id, int $total): Payment
    {
        $payment = new Payment();
        $payment->order_id = $response->id;
        $payment->type_payment = $request->type;
        $payment->value = $total;
        $payment->status = $status;
        $payment->cart_id = $cart_id->id;
        $payment->qrcode = $response->qr_codes[0]->links[0]->href ?? null;
        $payment->qrcode_base64 = $response->qr_codes[0]->links[1]->href ?? null;
        $payment->qrcode_text = $response->qr_codes[0]->text ?? null;
        $payment->reference_id = $response->reference_id;
        $payment->data_expiracao_qrcode = $response->qr_codes[0]->expiration_date[0]->text ?? null;
        $payment->boleto_pdf = $response->charges[0]->links[0]->href ?? null;
        $payment->boleto_png = $response->charges[0]->links[1]->href ?? null;
        $payment->barcode = $response->charges[0]->payment_method->boleto->barcode ?? null;
        $payment->barcode_formatado = $response->charges[0]->payment_method->boleto->formatted_barcode ?? null;
        $payment->boleto_id = $response->charges[0]->payment_method->boleto->barcode ?? null;

        $payment->data_vencimento_boleto = $response->charges[0]->payment_method->boleto->due_date ?? null;
        $payment->reference_code_credit_card = $response->charges[0]->payment_response->reference ?? null;
        $payment->credit_card_id = $response->charges[0]->id ?? null;
        try {
            $data = new DateTime($response->charges[0]->paid_at);
            $payment->data_pagamento = $data->format('Y-m-d H:i:s') ?? null;
        } catch (\Exception $e) {
            $payment->data_pagamento = $response->charges[0]->paid_at ?? null;
        }
        $payment->save();
        $cart_id->isActive = false;
        $cart_id->save();
        return $payment;
    }

    private function getCart(Request $request)
    {
        return $this->carrinhoService->getCart($request);
    }

    public function payment()
    {
        return Inertia::render('Payment/Payment', [
            'recaptchaSiteKey' => env('REACT_APP_RECAPTCHA_SITE_KEY'),
            'publiKey' => env('PUBLIC_KEY_PAGSEGURO'),
        ]);
    }

    public function gerarChavePublica()
    {
        $pagseguro = new PagSeguroService();
        try {
            $chave = $pagseguro->gerarChavePublica();
            return response()->json(['chave_publica' => $chave], 200);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }

    public function consultarPagamento($chargeId)
    {
        $pagseguro = new PagSeguroService();
        try {
            // Corrigir removendo o $ extra antes de $pagseguro
            $resultado = $pagseguro->consultarPagamento($chargeId);
            return response()->json($resultado);
        } catch (\Exception $e) {
            return response()->json([
                'error' => $e->getMessage()
            ], 500);
        }
    }
}
