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
            $table->string('funding')->change(); // Altera a coluna 'funding' para string
        });
    }

    public function down()
    {
        Schema::table('projects', function (Blueprint $table) {
            $table->decimal('funding', 8, 2)->change(); // Reverte para decimal (ajuste o tamanho conforme necessário)
        });
    }
};
