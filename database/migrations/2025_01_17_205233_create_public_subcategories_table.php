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
        Schema::create('public_subcategories', function (Blueprint $table) {
            $table->id();
            $table->foreignId('category_id')
                ->constrained('public_categories') // Relacionamento com public_categories
                ->onDelete('cascade'); // Excluir subcategorias ao excluir categoria
            $table->string('name', 100); // Nome da subcategoria
            $table->timestamps(); // Timestamps padrão
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('public_subcategories');
    }
};
