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
            $table->boolean('allow_description')->default(false)->after('name');
            $table->boolean('allow_geolocation')->default(false)->after('allow_description');
            $table->boolean('allow_lote')->default(false)->after('allow_geolocation');
            $table->boolean('allow_images')->default(false)->after('allow_lote');
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('restoration_activity_subcategories', function (Blueprint $table) {
            $table->dropColumn(['allow_description', 'allow_geolocation', 'allow_lote', 'allow_images']);
        });
    }
};
