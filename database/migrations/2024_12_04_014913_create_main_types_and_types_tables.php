<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up()
    {
        Schema::create('main_types', function (Blueprint $table) {
            $table->id();
            $table->string('name')->unique();
            $table->timestamps();
        });

        Schema::create('types', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->foreignId('main_type_id')->constrained('main_types')->onDelete('cascade');
            $table->timestamps();
        });

        // Inserir categorias principais
        DB::table('main_types')->insert([
            ['name' => 'Parcerias'],
            ['name' => 'Turismo regenerativo'],
            ['name' => 'Adoção'],
            ['name' => 'EducaBio'],
            ['name' => 'BFC e você'],
            ['name' => 'Comunicação'],
        ]);
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('types');
        Schema::dropIfExists('main_types');
    }
};
