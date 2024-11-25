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
        Schema::table('bfc_reports', function (Blueprint $table) {
            $table->string('name')->after('id')->nullable(); // Adiciona a coluna 'name' após 'id'
        });
    }

    public function down()
    {
        Schema::table('bfc_reports', function (Blueprint $table) {
            $table->dropColumn('name');
        });
    }
};
