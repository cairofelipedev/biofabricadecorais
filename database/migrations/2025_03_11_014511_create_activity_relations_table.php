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
        Schema::create('activity_relations', function (Blueprint $table) {
            $table->id();
            $table->foreignId('activity_id')->constrained('restoration_activity_subcategories')->onDelete('cascade');
            $table->foreignId('previous_activity_id')->constrained('restoration_activity_subcategories')->onDelete('cascade');
            $table->timestamps();
        });
    }

    public function down()
    {
        Schema::dropIfExists('activity_relations');
    }
};
