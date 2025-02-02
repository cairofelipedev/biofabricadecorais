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
        Schema::create('mosaico', function (Blueprint $table) {
            $table->id();
            $table->string('text');
            $table->string('image');
            $table->string('link');
            $table->boolean('publish')->default(false);
            $table->timestamps();
        });
    }

    public function down()
    {
        Schema::dropIfExists('mosaico');
    }
};
