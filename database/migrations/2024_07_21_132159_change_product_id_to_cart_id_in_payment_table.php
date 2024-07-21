<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up()
    {
        Schema::table('payment', function (Blueprint $table) {
            // Primeiro, remova a chave estrangeira existente
            $table->dropForeign(['product_id']);
            $table->dropColumn('product_id');

            // Adicione a nova coluna cart_id e defina a nova chave estrangeira
            $table->unsignedBigInteger('cart_id')->nullable()->after('id');
            $table->foreign('cart_id')->references('id')->on('carts')->onDelete('cascade');
        });
    }

    public function down()
    {
        Schema::table('payment', function (Blueprint $table) {
            // Para reverter a migração, remova a nova chave estrangeira
            $table->dropForeign(['cart_id']);
            $table->dropColumn('cart_id');

            // Adicione a coluna product_id de volta e defina a chave estrangeira original
            $table->unsignedBigInteger('product_id')->nullable()->after('id');
            $table->foreign('product_id')->references('id')->on('products')->onDelete('cascade');
        });
    }
};
