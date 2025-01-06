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
            // Remove a coluna 'images', caso exista
            $table->dropColumn('images');
        });

        Schema::table('restoration_activities', function (Blueprint $table) {
            // Recria a coluna 'images' com DEFAULT NULL
            $table->longText('images')
                ->nullable() // Permite valores NULL
                ->comment('(DC2Type:json)')
                ->default(null); // Define o padrão como NULL
        });
    }

    public function down()
    {
        Schema::table('restoration_activities', function (Blueprint $table) {
            $table->dropColumn('images');
        });

        Schema::table('restoration_activities', function (Blueprint $table) {
            $table->json('images')->nullable(false);
        });
    }
};
