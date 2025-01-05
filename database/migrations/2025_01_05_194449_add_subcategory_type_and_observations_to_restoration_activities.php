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
            $table->unsignedBigInteger('subcategory_id')->nullable()->after('category_id');
            $table->string('type')->nullable()->after('subcategory_id');
            $table->longText('observations')->nullable()->after('type');
            $table->foreign('subcategory_id')->references('id')->on('restoration_activity_subcategories')->onDelete('set null');
        });
    }

    /**
     * Reverte as alterações.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('restoration_activities', function (Blueprint $table) {
            $table->dropForeign(['subcategory_id']);
            $table->dropColumn(['subcategory_id', 'type', 'observations']);
        });
    }
};
