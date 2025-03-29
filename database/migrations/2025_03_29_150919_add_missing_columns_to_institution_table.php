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
        Schema::table('institution', function (Blueprint $table) {
            $table->string('keywords')->nullable()->after('name'); // Palavras-chave
            $table->string('instagram')->nullable()->after('linkedin'); // Instagram
            $table->string('vertical')->nullable()->after('hyperlink'); // Vertical
            $table->string('origin')->nullable()->after('vertical'); // Origem
            $table->string('subcategoria_publica')->nullable()->after('origin'); // Subcategoria pública
            $table->string('uf')->nullable()->after('subcategoria_publica'); // Estado
            $table->string('country')->nullable()->after('uf'); // País
            $table->unsignedBigInteger('responsible')->nullable()->after('description'); // Responsável
            $table->unsignedBigInteger('negotiation_responsible')->nullable()->after('responsible'); // Indicar responsável

            $table->foreign('responsible')->references('id')->on('admin_users')->onDelete('set null');
            $table->foreign('negotiation_responsible')->references('id')->on('admin_users')->onDelete('set null');
        });
    }

    public function down()
    {
        Schema::table('institution', function (Blueprint $table) {
            $table->dropColumn(['keywords', 'instagram', 'vertical', 'origin', 'subcategoria_publica', 'uf', 'country', 'responsible', 'negotiation_responsible']);
        });
    }
};
