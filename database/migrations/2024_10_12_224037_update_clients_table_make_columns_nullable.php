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
        Schema::table('clients', function (Blueprint $table) {
            $table->string('whatsapp')->nullable()->change();
            $table->string('status')->nullable()->change();
            $table->string('origin')->nullable()->change();
            $table->string('responsible')->nullable()->change();
        });
    }

    public function down()
    {
        Schema::table('clients', function (Blueprint $table) {
            $table->string('whatsapp')->nullable(false)->change();
            $table->string('status')->nullable(false)->change();
            $table->string('origin')->nullable(false)->change();
            $table->string('responsible')->nullable(false)->change();
        });
    }
};
