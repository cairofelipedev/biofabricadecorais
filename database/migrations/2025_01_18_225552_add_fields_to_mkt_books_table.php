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
        Schema::table('mkt_book', function (Blueprint $table) {
            $table->string('category')->nullable()->after('name');
            $table->text('description')->nullable()->after('category');
            $table->string('type')->nullable()->after('description');
        });
    }

    public function down()
    {
        Schema::table('mkt_book', function (Blueprint $table) {
            $table->dropColumn(['category', 'description', 'type']);
        });
    }
};
