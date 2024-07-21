<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('payment', function (Blueprint $table) {
            $table->date('order_id')->nullable();
            $table->string('reference_id')->nullable();
            $table->string('qrcode')->nullable();
            $table->string('qrcode_base64')->nullable();
            $table->string('boleto_pdf')->nullable();
            $table->string('boleto_png')->nullable();
            $table->string('barcode')->nullable();
            $table->string('barcode_formatado')->nullable();
            $table->date('boleto_id')->nullable();
            $table->date('data_vencimento_boleto')->nullable();
            $table->string('reference_code_credit_card')->nullable();
            $table->date('credit_card_id')->nullable();
            $table->date('data_pagamento')->nullable();
            $table->date('data_expiracao_qrcode')->nullable();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('payment', function (Blueprint $table) {
            $table->dropColumn('order_id');
            $table->dropColumn('reference_id');
            $table->dropColumn('qrcode');
            $table->dropColumn('qrcode_base64');
            $table->dropColumn('boleto_pdf');
            $table->dropColumn('boleto_png');
            $table->dropColumn('barcode');
            $table->dropColumn('barcode_formatado');
            $table->dropColumn('boleto_id');
            $table->dropColumn('data_vencimento_boleto');
            $table->dropColumn('reference_code_credit_card');
            $table->dropColumn('credit_card_id');
            $table->dropColumn('data_pagamento');
            $table->dropColumn('data_expiracao_qrcode');
        });
    }
};
