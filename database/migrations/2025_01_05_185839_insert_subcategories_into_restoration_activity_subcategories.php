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
        DB::table('restoration_activity_subcategories')->insert([
            // Gestão e Governança
            ['category_id' => 1, 'name' => 'Coordenar a elaboração e disponibilidade de insumos para garantir o funcionamento da estrutura física do setor/território', 'created_at' => now(), 'updated_at' => now()],
            ['category_id' => 1, 'name' => 'Controle dos dados produtivos do território', 'created_at' => now(), 'updated_at' => now()],
            ['category_id' => 1, 'name' => 'Elaborar o calendário de atividades do território', 'created_at' => now(), 'updated_at' => now()],
            ['category_id' => 1, 'name' => 'Consolidação de indicadores de restauração e construção do relatório mensal', 'created_at' => now(), 'updated_at' => now()],
            ['category_id' => 1, 'name' => 'Compras semanais', 'created_at' => now(), 'updated_at' => now()],

            // Saída de Campo, Equipe e Parceiros
            ['category_id' => 2, 'name' => 'Organizar saída', 'created_at' => now(), 'updated_at' => now()],
            ['category_id' => 2, 'name' => 'Snorkel', 'created_at' => now(), 'updated_at' => now()],
            ['category_id' => 2, 'name' => 'Scuba', 'created_at' => now(), 'updated_at' => now()],
            ['category_id' => 2, 'name' => 'Uso de ferramentas específicas', 'created_at' => now(), 'updated_at' => now()],
            ['category_id' => 2, 'name' => 'Limpeza, higienização e acondicionamento adequado dos itens utilizados', 'created_at' => now(), 'updated_at' => now()],

            // Manutenção / Portuária
            ['category_id' => 3, 'name' => 'Jangada BFC', 'created_at' => now(), 'updated_at' => now()],
            ['category_id' => 3, 'name' => 'Tanque-rede', 'created_at' => now(), 'updated_at' => now()],
            ['category_id' => 3, 'name' => 'Sinalização da fazenda', 'created_at' => now(), 'updated_at' => now()],
            ['category_id' => 3, 'name' => 'Berçários', 'created_at' => now(), 'updated_at' => now()],
            ['category_id' => 3, 'name' => 'Área de transplantação', 'created_at' => now(), 'updated_at' => now()],
            ['category_id' => 3, 'name' => 'Outras atividades de manutenção', 'created_at' => now(), 'updated_at' => now()],

            // Manutenção Tamandaré
            ['category_id' => 4, 'name' => 'Sinalização da fazenda', 'created_at' => now(), 'updated_at' => now()],
            ['category_id' => 4, 'name' => 'Berçários', 'created_at' => now(), 'updated_at' => now()],
            ['category_id' => 4, 'name' => 'Área de transplantação', 'created_at' => now(), 'updated_at' => now()],

            // Manutenção Maragogi
            ['category_id' => 5, 'name' => 'Sinalização da fazenda', 'created_at' => now(), 'updated_at' => now()],
            ['category_id' => 5, 'name' => 'Berçários', 'created_at' => now(), 'updated_at' => now()],
            ['category_id' => 5, 'name' => 'Área de transplantação', 'created_at' => now(), 'updated_at' => now()],
            ['category_id' => 5, 'name' => 'Outras atividades de manutenção', 'created_at' => now(), 'updated_at' => now()],

            // Infraestrutura
            ['category_id' => 6, 'name' => 'Instalação de estruturas subaquáticas', 'created_at' => now(), 'updated_at' => now()],
            ['category_id' => 6, 'name' => 'Transporte de mesas, colônias e afins', 'created_at' => now(), 'updated_at' => now()],
            ['category_id' => 6, 'name' => 'Manutenção de ferramentas e equipamentos de trabalho', 'created_at' => now(), 'updated_at' => now()],
            ['category_id' => 6, 'name' => 'Organização de estoques', 'created_at' => now(), 'updated_at' => now()],

            // Restante dos inserts omitidos para brevidade
        ]);
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        DB::table('restoration_activity_subcategories')->truncate();
    }
};
