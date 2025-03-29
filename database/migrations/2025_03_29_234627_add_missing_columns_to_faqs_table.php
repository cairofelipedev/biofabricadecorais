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
        Schema::table('faqs', function (Blueprint $table) {
            $table->string('category')->nullable()->after('id');
            $table->string('subcategory')->nullable()->after('category');
            $table->string('responsible')->nullable()->after('answer');
            $table->date('date')->nullable()->after('responsible');
            $table->boolean('publish')->default(false)->after('date');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down()
    {
        Schema::table('faqs', function (Blueprint $table) {
            $table->dropColumn(['category', 'subcategory', 'responsible', 'date', 'publish']);
        });
    }
};
