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
        Schema::table('techno_scientific_contributions', function (Blueprint $table) {
            $table->string('institution')->nullable()->after('artwork');
            $table->date('date')->nullable()->after('mini_description');
            $table->text('authors')->nullable()->after('date');
            $table->text('partners')->nullable()->after('authors');
            $table->text('projects')->nullable()->after('partners');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down()
    {
        Schema::table('techno_scientific_contributions', function (Blueprint $table) {
            $table->dropColumn(['institution', 'date', 'authors', 'partners', 'projects']);
        });
    }
};
