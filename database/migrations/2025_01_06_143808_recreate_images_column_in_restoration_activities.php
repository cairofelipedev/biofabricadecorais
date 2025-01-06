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
        Schema::table('restoration_activities', function (Blueprint $table) {
            // Remove a coluna 'images'
            $table->dropColumn('images');
        });

        Schema::table('restoration_activities', function (Blueprint $table) {
            // Recria a coluna 'images' com o tipo e padrão desejado
            $table->longText('images')
                ->default('[]') // Define o valor padrão como um array vazio
                ->comment('(DC2Type:json)'); // Adiciona o comentário para indicar que é um JSON
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down()
    {
        Schema::table('restoration_activities', function (Blueprint $table) {
            // Remove a nova coluna 'images'
            $table->dropColumn('images');
        });

        Schema::table('restoration_activities', function (Blueprint $table) {
            // Recria a coluna 'images' como JSON
            $table->json('images')->nullable(false);
        });
    }
};
