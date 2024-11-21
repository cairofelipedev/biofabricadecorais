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
        Schema::create('partners', function (Blueprint $table) {
            $table->id();
            $table->string('category');
            $table->string('logo');
            $table->text('mini_bio');
            $table->json('photos')->nullable(); // Para armazenar várias fotos
            $table->timestamps();
            $table->boolean('publish')->default(false); // Adiciona a coluna publish
        });
    }

    public function down()
    {
        Schema::dropIfExists('partners');
    }
};
