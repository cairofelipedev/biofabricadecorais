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
        Schema::create('journey_biotourists', function (Blueprint $table) {
            $table->id();
            $table->foreignId('client_id')->constrained('clients')->onDelete('cascade'); // Foreign key
            $table->string('experience'); // Client's experience field
            $table->boolean('validated')->default(false); // Validation status (true/false)
            $table->boolean('send_guide')->default(false); // Whether to send the guide
            $table->timestamps(); // Default created_at and updated_at fields
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('journey_biotourists');
    }
};
