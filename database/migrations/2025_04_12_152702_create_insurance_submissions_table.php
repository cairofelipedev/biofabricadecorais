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
        Schema::create('insurance_submissions', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('cart_id');
            $table->json('payload'); // Armazena o JSON completo
            $table->boolean('processed')->default(false);
            $table->timestamps();

            $table->foreign('cart_id')->references('id')->on('carts');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('insurance_submissions');
    }
};
