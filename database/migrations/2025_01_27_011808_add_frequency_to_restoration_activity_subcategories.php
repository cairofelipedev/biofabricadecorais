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
        Schema::table('restoration_activity_subcategories', function (Blueprint $table) {
            $table->string('frequency')->nullable()->after('allow_images'); // Adiciona a coluna após 'allow_images'
        });
    }

    /**
     * Reverte a migração.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('restoration_activity_subcategories', function (Blueprint $table) {
            $table->dropColumn('frequency');
        });
    }
};
