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
        Schema::create('bfc_reports', function (Blueprint $table) {
            $table->id();
            $table->string('artwork'); // Caminho para a arte
            $table->text('mini_description');
            $table->string('original_link'); // Link para o documento original
            $table->timestamps();
            $table->boolean('publish')->default(false); // Adiciona a coluna publish
        });
    }

    public function down()
    {
        Schema::dropIfExists('bfc_reports');
    }
};
