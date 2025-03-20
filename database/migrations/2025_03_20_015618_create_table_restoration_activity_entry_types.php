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
        Schema::create('restoration_activity_entry_types', function (Blueprint $table) {
            $table->id();
            $table->foreignId('activity_id')->constrained('restoration_activity_subcategories')->onDelete('cascade');
            $table->string('type'); // input, dropdown, textarea, video, etc.
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('table_restoration_activity_entry_types');
    }
};
