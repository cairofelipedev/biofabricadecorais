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
        Schema::create('techno_scientific_contributions', function (Blueprint $table) {
            $table->id();
            $table->string('category');
            $table->string('artwork'); // Caminho para a arte
            $table->text('mini_description');
            $table->string('external_link'); // Link externo (sem acesso direto ao documento)
            $table->boolean('publish')->default(false); // Adiciona a coluna publish
            $table->timestamps();
        });
    }

    public function down()
    {
        Schema::dropIfExists('techno_scientific_contributions');
    }
};
