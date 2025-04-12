<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class TouristInsurance extends Model
{
    protected $fillable = [
        'cart_id',
        'nome_evento',
        'data_inicio',
        'hora_inicio',
        'local_evento',
        'descricao',
        'numero_inscricao',
        'nome',
        'cpf',
        'data_nascimento',
        'email',
        'telefone',
        'estrangeiro',
        'numero_passaporte',
        'nacionalidade',
        'enviado'
    ];
}