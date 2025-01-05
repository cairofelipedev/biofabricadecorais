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
            // Adiciona a coluna lote
            $table->string('lote')->nullable()->after('observations');
        });
    }

    /**
     * Reverte as alterações.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('restoration_activities', function (Blueprint $table) {
            // Remove a coluna lote
            $table->dropColumn('lote');
        });
    }
};
