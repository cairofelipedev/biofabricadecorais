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
        Schema::table('restoration_activities', function (Blueprint $table) {
            if (Schema::hasColumn('restoration_activities', 'images')) {
                // Remove a coluna 'images' se ela existir
                $table->dropColumn('images');
            }
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down()
    {
        Schema::table('restoration_activities', function (Blueprint $table) {
            // Recria a coluna 'images' caso seja necessário
            $table->json('images')->nullable();
        });
    }
};
