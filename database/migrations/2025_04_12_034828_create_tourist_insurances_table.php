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
        Schema::create('tourist_insurances', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('cart_id');
            $table->string('nome_evento');
            $table->date('data_inicio');
            $table->time('hora_inicio');
            $table->string('local_evento')->default('Pernambuco');
            $table->text('descricao')->nullable();
            $table->string('numero_inscricao');
            $table->string('nome');
            $table->string('cpf');
            $table->date('data_nascimento');
            $table->string('email');
            $table->string('telefone');
            $table->string('estrangeiro')->default('N');
            $table->string('numero_passaporte')->nullable();
            $table->string('nacionalidade')->nullable();
            $table->boolean('enviado')->default(false);
            $table->timestamps();

            $table->foreign('cart_id')->references('id')->on('carts');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('tourist_insurances');
    }
};
