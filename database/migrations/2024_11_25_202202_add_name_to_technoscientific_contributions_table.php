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
        Schema::table('techno_scientific_contributions', function (Blueprint $table) {
            $table->string('name')->after('id')->nullable(); // Adiciona a coluna 'name' após 'id'
        });
    }

    public function down()
    {
        Schema::table('techno_scientific_contributions', function (Blueprint $table) {
            $table->dropColumn('name');
        });
    }
};
