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
        Schema::table('awards', function (Blueprint $table) {
            $table->string('institution')->nullable()->after('artwork');
            $table->date('date')->nullable()->after('mini_description');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down()
    {
        Schema::table('awards', function (Blueprint $table) {
            $table->dropColumn(['institution', 'date']);
        });
    }
};
