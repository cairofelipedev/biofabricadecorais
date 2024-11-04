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
        // Remover a chave estrangeira usando comando SQL
        DB::statement('ALTER TABLE projects DROP FOREIGN KEY projects_user_id_foreign');

        // Alterar a coluna user_id para permitir NULL
        DB::statement('ALTER TABLE projects MODIFY user_id BIGINT UNSIGNED NULL');
    }

    public function down()
    {
        // Reverter a coluna user_id para NOT NULL
        DB::statement('ALTER TABLE projects MODIFY user_id BIGINT UNSIGNED NOT NULL');

        // Adicionar a chave estrangeira novamente
        DB::statement('ALTER TABLE projects ADD CONSTRAINT projects_user_id_foreign FOREIGN KEY (user_id) REFERENCES admin_users(id) ON DELETE CASCADE');
    }
};
