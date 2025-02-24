<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Procedimento extends Model
{
    use HasFactory;

    protected $fillable = ['nome', 'atividades', 'objetivo', 'aplicabilidade'];

    public function cargos()
    {
        return $this->belongsToMany(Cargo::class, 'cargo_procedimento');
    }
}
