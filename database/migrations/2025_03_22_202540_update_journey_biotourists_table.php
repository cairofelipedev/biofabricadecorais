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
        Schema::table('journey_biotourists', function (Blueprint $table) {
            $table->dropColumn('validated');
        });
    }

    public function down()
    {
        Schema::table('journey_biotourists', function (Blueprint $table) {
            $table->boolean('validated')->default(0);
        });
    }
};
