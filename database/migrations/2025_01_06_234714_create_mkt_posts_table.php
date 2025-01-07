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
        Schema::create('mkt_posts', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->foreignId('book_id')->constrained('mkt_book')->onDelete('cascade');
            $table->foreignId('public_id')->constrained('mkt_public')->onDelete('cascade');
            $table->string('type');
            $table->dateTime('date_start');
            $table->dateTime('date_end')->nullable();
            $table->enum('status', ['active', 'inactive', 'draft']);
            $table->timestamps();
        });
    }

    public function down()
    {
        Schema::dropIfExists('mkt_posts');
    }
};
