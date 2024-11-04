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
            $table->string('channels')->nullable()->change(); // Torna a coluna 'channels' nula
        });
    }

    public function down()
    {
        Schema::table('projects', function (Blueprint $table) {
            $table->string('channels')->nullable(false)->change(); // Reverte para não nula
        });
    }
};
