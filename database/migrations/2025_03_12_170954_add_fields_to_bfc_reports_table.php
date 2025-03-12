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
        Schema::table('bfc_reports', function (Blueprint $table) {
            $table->decimal('price', 10, 2)->after('original_link')->nullable();
            $table->json('partner_ids')->after('price')->nullable();
            $table->dateTime('published_at')->after('partner_ids')->nullable();
            $table->string('country', 100)->after('published_at')->nullable();
            $table->string('city', 100)->after('country')->nullable();
        });
    }

    public function down()
    {
        Schema::table('bfc_reports', function (Blueprint $table) {
            $table->dropColumn(['price', 'partner_ids', 'published_at', 'country', 'city']);
        });
    }
};
