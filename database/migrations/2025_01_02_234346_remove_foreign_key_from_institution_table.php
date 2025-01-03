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
        // Remover a chave estrangeira
        Schema::table('institution', function (Blueprint $table) {
            // Certifique-se de que o nome da constraint esteja correto
            $table->dropForeign(['user_id']); // Ajuste o nome da coluna se necessário
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        // Recriar a chave estrangeira, caso a migração seja revertida
        Schema::table('institution', function (Blueprint $table) {
            $table->foreign('user_id')->references('id')->on('admin_users')->onDelete('cascade');
        });
    }
};
