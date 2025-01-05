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
        // Inserindo os valores na tabela
        $categories = [
            'Gestão e Governança',
            'Saída de campo, equipe e parceiros',
            'Manutenção / Portuária',
            'Manutenção Tamandaré',
            'Manutenção Maragogi',
            'Infraestrutura',
            'Produção de Insumos',
            'Preparação e Manejo de Sistemas',
            'Mapeamento e Rastreabilidade',
            'Produção de Corais',
            'Manejo de Corais',
            'Monitoramento',
            'Atividades Integradas',
            'Pesquisa'
        ];

        foreach ($categories as $category) {
            DB::table('restoration_activity_categories')->insert([
                'name' => $category,
                'created_at' => now(),
                'updated_at' => now(),
            ]);
        }
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        // Remover os valores inseridos
        DB::table('restoration_activity_categories')->whereIn('name', [
            'Gestão e Governança',
            'Saída de campo, equipe e parceiros',
            'Manutenção / Portuária',
            'Manutenção Tamandaré',
            'Manutenção Maragogi',
            'Infraestrutura',
            'Produção de Insumos',
            'Preparação e Manejo de Sistemas',
            'Mapeamento e Rastreabilidade',
            'Produção de Corais',
            'Manejo de Corais',
            'Monitoramento',
            'Atividades Integradas',
            'Pesquisa'
        ])->delete();
    }
};
