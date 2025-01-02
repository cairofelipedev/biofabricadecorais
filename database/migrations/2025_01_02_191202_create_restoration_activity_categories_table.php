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
        Schema::create('restoration_activity_categories', function (Blueprint $table) {
            $table->id(); // ID único
            $table->string('name'); // Nome da categoria
            $table->timestamps(); // Timestamps padrão
        });
    }

    public function down()
    {
        Schema::dropIfExists('restoration_activity_categories');
    }
};
