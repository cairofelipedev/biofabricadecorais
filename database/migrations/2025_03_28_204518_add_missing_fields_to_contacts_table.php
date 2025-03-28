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
        Schema::table('contacts', function (Blueprint $table) {
            $table->string('instagram')->nullable()->after('whatsapp');
            $table->string('vertical')->nullable()->after('business');
            $table->dateTime('deadline')->nullable()->after('interest');
            $table->string('country')->nullable()->after('uf');
            $table->string('negotiation_responsible')->nullable()->after('responsible');
        });
    }

    public function down()
    {
        Schema::table('contacts', function (Blueprint $table) {
            $table->dropColumn(['instagram', 'vertical', 'deadline', 'country', 'negotiation_responsible']);
        });
    }
};
