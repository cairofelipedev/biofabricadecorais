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
        Schema::table('projects', function (Blueprint $table) {
            $table->string('responsible')->nullable(); // Adicionando o campo 'responsible' que permite nulo
            $table->string('contact')->nullable(); // Adicionando o campo 'responsible' que permite nulo
        });
    }

    public function down()
    {
        Schema::table('projects', function (Blueprint $table) {
            $table->dropColumn('responsible'); // Removendo o campo 'responsible' na reversão
            $table->dropColumn('contact'); // Removendo o campo 'responsible' na reversão
        });
    }
};
