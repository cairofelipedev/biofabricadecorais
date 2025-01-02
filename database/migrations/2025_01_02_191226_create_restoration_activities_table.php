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
        Schema::create('restoration_activities', function (Blueprint $table) {
            $table->id();
            $table->foreignId('category_id')->constrained('restoration_activity_categories')->onDelete('cascade');
            $table->foreignId('user_id')->constrained('users')->onDelete('cascade');
            $table->text('description');
            $table->date('start_date');
            $table->date('end_date')->nullable();
            $table->string('geolocation');
            $table->string('images');
            $table->timestamps();
        });
    }

    public function down()
    {
        Schema::dropIfExists('restoration_activities');
    }
};
