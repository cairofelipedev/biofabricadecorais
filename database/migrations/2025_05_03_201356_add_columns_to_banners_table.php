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
        Schema::table('banners', function (Blueprint $table) {
            $table->string('image_desktop', 512)->nullable(); // Imagem para desktop
            $table->string('image_mobile', 512)->nullable(); // Imagem para mobile
            $table->string('page', 255)->nullable(); // Página onde o banner será exibido
        });
    }

    public function down()
    {
        Schema::table('banners', function (Blueprint $table) {
            $table->dropColumn(['image_desktop', 'image_mobile', 'page']);
        });
    }
};
