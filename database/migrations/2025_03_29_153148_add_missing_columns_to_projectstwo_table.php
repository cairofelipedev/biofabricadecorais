<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up() {
        Schema::table('projects', function (Blueprint $table) {
            $table->string('institution_name')->nullable()->after('id');
            $table->string('keywords')->nullable()->after('institution_name');
            $table->string('call_name')->nullable()->after('keywords');
            $table->string('mini_description')->nullable()->after('call_name');
            $table->dateTime('deadline')->change();
            $table->enum('interest_level', ['Alto', 'Médio', 'Baixo', 'Nulo'])->nullable()->after('focus');
            $table->string('contact_email')->nullable()->after('location');
            $table->string('contact_phone', 20)->nullable()->after('contact_email');
            $table->text('critical_points')->nullable()->after('contact_phone');
            $table->enum('origin', ['Equipe', 'Redação', 'Orgânico', 'Reportagens'])->nullable()->after('critical_points');
            $table->string('uf', 2)->nullable()->after('origin');
            $table->string('country')->nullable()->after('uf');
            $table->text('observation')->nullable()->after('country');
            $table->string('negotiation_responsible')->nullable()->after('responsible');
            $table->text('direction_notes')->nullable()->after('negotiation_responsible');
        });
    }

    public function down() {
        Schema::table('projects', function (Blueprint $table) {
            $table->dropColumn([
                'institution_name',
                'keywords',
                'call_name',
                'mini_description',
                'call_value',
                'interest_level',
                'contact_email',
                'contact_phone',
                'critical_points',
                'origin',
                'uf',
                'country',
                'observation',
                'negotiation_responsible',
                'direction_notes'
            ]);
        });
    }

};
