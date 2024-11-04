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
            $table->text('calls')->change(); // Alterando para tipo text
        });
    }

    public function down()
    {
        Schema::table('projects', function (Blueprint $table) {
            $table->string('calls', 255)->change(); // Reverter para string com limite, se necessário
        });
    }
};
