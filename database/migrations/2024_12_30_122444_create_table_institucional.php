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
        Schema::create('institution', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('segment');
            $table->string('channels');
            $table->unsignedInteger('user_id');
            $table->string('hyperlink')->nullable();
            $table->string('linkedin')->nullable();
            $table->string('responsible')->nullable();
            $table->text('description')->nullable();
            $table->string('status')->nullable();
            $table->timestamps();

            // Foreign key constraint
            $table->foreign('user_id')->references('id')->on('admin_users')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('institucional');
    }
};
