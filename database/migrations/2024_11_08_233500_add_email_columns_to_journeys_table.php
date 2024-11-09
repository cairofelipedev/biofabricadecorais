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
            for ($i = 1; $i <= 6; $i++) {
                $table->string("email{$i}_img")->nullable();
                $table->timestamp("email_sent_at_{$i}")->nullable();
            }
        });
    }

    public function down()
    {
        Schema::table('journeys', function (Blueprint $table) {
            for ($i = 1; $i <= 6; $i++) {
                $table->dropColumn(["email{$i}_img", "email_sent_at_{$i}"]);
            }
        });
    }
};
