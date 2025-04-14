<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up()
    {
        // Apaga todos os dados
        DB::table('institution')->truncate();

        // Ajusta os campos para aceitar NULL
        Schema::table('institution', function (Blueprint $table) {
            $table->string('segment')->nullable()->change();
            $table->unsignedBigInteger('channels')->nullable()->change();
        });
    }

    public function down()
    {
        // Caso precise reverter (voltar pra NOT NULL, só exemplo)
        Schema::table('institution', function (Blueprint $table) {
            $table->string('segment')->nullable(false)->change();
            $table->unsignedBigInteger('channels')->nullable(false)->change();
        });
    }
};
