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
        Schema::create('projects', function (Blueprint $table) {
            $table->id();
            $table->string('funder');
            $table->string('segment');
            $table->string('channels');
            $table->unsignedInteger('user_id'); // Altere para unsignedInteger
            $table->string('hyperlink')->nullable();
            $table->string('announcement')->nullable();
            $table->decimal('funding', 15, 2)->nullable();
            $table->string('calls')->nullable();
            $table->string('benefits')->nullable();
            $table->date('deadline')->nullable();
            $table->string('focus')->nullable();
            $table->string('difficulty')->nullable();
            $table->string('location')->nullable();
            $table->text('description')->nullable();
            $table->string('status')->nullable();
            $table->timestamps();
        
            // Foreign key constraint
            $table->foreign('user_id')->references('id')->on('admin_users')->onDelete('cascade');
        });
    }

    public function down()
    {
        Schema::dropIfExists('projects');
    }
};
