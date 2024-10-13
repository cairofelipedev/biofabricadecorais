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
        Schema::table('clients', function (Blueprint $table) {
            $table->string('cpf_cnpj', 14)->nullable();
            $table->string('street')->nullable();
            $table->string('number')->nullable();
            $table->string('complement')->nullable();
            $table->string('locality')->nullable();
            $table->string('city')->nullable();
            $table->string('region_code', 2)->nullable();
            $table->string('country', 3)->nullable();
            $table->string('postal_code', 9)->nullable();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('clients', function (Blueprint $table) {
            $table->dropColumn([
                'cpf_cnpj',
                'street',
                'number',
                'complement',
                'locality',
                'city',
                'region_code',
                'country',
                'postal_code',
            ]);
        });
    }
};
