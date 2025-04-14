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
        Schema::table('clients', function (Blueprint $table) {
            $table->longText('apresentacao')->nullable();
            $table->longText('proposta')->nullable();
            $table->longText('negociacao')->nullable();
            $table->longText('aprovacao')->nullable();
            $table->string('status_aprovacao')->nullable(); // SIM, NÃO, PARCIAL
            $table->boolean('validacao')->default(false);   // Switch para marcar aprovado ou não
        });
    }

    public function down()
    {
        Schema::table('clients', function (Blueprint $table) {
            $table->dropColumn([
                'apresentacao',
                'proposta',
                'negociacao',
                'aprovacao',
                'status_aprovacao',
                'validacao'
            ]);
        });
    }
};
