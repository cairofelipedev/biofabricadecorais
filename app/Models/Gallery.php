<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Gallery extends Model
{
    use HasFactory;

    // Definir o nome da tabela corretamente
    protected $table = 'galleries';

    // Caso queira definir quais campos podem ser preenchidos em massa
    protected $fillable = ['name', 'link', 'partner', 'project', 'location', 'image'];
}
