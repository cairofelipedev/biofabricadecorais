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
        Schema::table('journeys', function (Blueprint $table) {
            $table->string('certificate')->nullable()->after('client_id'); // Adiciona a coluna certificate
        });
    }

    public function down()
    {
        Schema::table('journeys', function (Blueprint $table) {
            $table->dropColumn('certificate');
        });
    }
};
