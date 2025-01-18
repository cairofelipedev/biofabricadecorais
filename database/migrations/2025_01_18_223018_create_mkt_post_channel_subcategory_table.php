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
        Schema::create('mkt_post_channel_subcategory', function (Blueprint $table) {
            $table->id();
            $table->foreignId('mkt_post_id')->constrained()->onDelete('cascade');
            $table->foreignId('channel_subcategory_id')->constrained('channels_subcategories')->onDelete('cascade');
            $table->timestamps();
        });
    }

    public function down()
    {
        Schema::dropIfExists('mkt_post_channel_subcategory');
    }
};
