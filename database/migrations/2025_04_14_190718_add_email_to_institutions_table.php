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
        Schema::table('institution', function (Blueprint $table) {
            $table->string('email')->nullable()->after('name'); // Adicionando email
        });
    }

    public function down()
    {
        Schema::table('institution', function (Blueprint $table) {
            $table->dropColumn('email'); // Revertendo a adição
        });
    }
};
