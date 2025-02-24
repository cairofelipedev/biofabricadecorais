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
        Schema::create('procedimentos', function (Blueprint $table) {
            $table->id();
            $table->string('nome');
            $table->text('atividades');
            $table->text('objetivo');
            $table->text('aplicabilidade');
            $table->timestamps();
        });
    }

    public function down()
    {
        Schema::dropIfExists('procedimentos');
    }
};
