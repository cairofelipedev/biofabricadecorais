<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('channels', function (Blueprint $table) {
            $table->id();
            $table->string('name', 255);
            $table->timestamps();
            $table->unsignedBigInteger('id_category')->nullable();
            $table->unsignedBigInteger('id_subcategory')->nullable();
            $table->text('definicao')->nullable();

            $table->foreign('id_category')
                ->references('id')
                ->on('channels_categories')
                ->onDelete('set null');

            $table->foreign('id_subcategory')
                ->references('id')
                ->on('channels_subcategories')
                ->onDelete('set null');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('channels');
    }
};
