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
        Schema::table('mkt_public', function (Blueprint $table) {
            $table->foreignId('id_category')
                ->nullable()
                ->constrained('public_categories') // Relacionamento com public_categories
                ->onDelete('set null'); // Permitir valores nulos ao excluir a category
            $table->foreignId('id_subcategory')
                ->nullable()
                ->constrained('public_subcategories') // Relacionamento com public_subcategories
                ->onDelete('set null'); // Permitir valores nulos ao excluir a subcategory
            $table->text('definicao')->nullable(); // Definição adicional
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('mkt_public', function (Blueprint $table) {
            $table->dropForeign(['id_category']);
            $table->dropForeign(['id_subcategory']);
            $table->dropColumn(['id_category', 'id_subcategory', 'definicao']);
        });
    }
};
