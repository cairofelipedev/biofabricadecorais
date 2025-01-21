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
        Schema::table('restoration_activity_categories', function (Blueprint $table) {
            $table->string('sector', 255)->nullable()->after('name'); // Adiciona a coluna "sector"
        });
    }

    /**
     * Reverte as mudanças no banco de dados.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('restoration_activity_categories', function (Blueprint $table) {
            $table->dropColumn('sector'); // Remove a coluna "sector"
        });
    }
};
