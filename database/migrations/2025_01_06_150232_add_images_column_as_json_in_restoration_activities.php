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
            // Adiciona a coluna 'images' com o tipo JSON e padrão NULL
            $table->json('images')->nullable()->default(null);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down()
    {
        Schema::table('restoration_activities', function (Blueprint $table) {
            // Remove a coluna 'images'
            $table->dropColumn('images');
        });
    }
};
