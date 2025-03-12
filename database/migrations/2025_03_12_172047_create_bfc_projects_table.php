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
        Schema::create('bfc_projects', function (Blueprint $table) {
            $table->id();
            $table->string('name', 255);
            $table->foreignId('partner_id')->constrained('partners')->onDelete('cascade');
            $table->string('year', 255); // Alterado para string(255)
            $table->timestamps();
        });
    }

    public function down()
    {
        Schema::dropIfExists('bfc_projects');
    }
};
