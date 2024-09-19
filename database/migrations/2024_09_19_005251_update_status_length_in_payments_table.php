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
        Schema::table('payment', function (Blueprint $table) {
            $table->string('status', 50)->change();  // Ajuste o tamanho conforme necessário
        });
    }

    public function down()
    {
        Schema::table('payment', function (Blueprint $table) {
            $table->string('status', 2)->change();  // Volta ao tamanho original
        });
    }
};
