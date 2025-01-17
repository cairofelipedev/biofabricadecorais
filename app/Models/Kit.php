<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Kit extends Model
{
    use HasFactory;
    protected $title = 'kits';
    protected $fillable = ['name']; // Colunas que podem ser preenchidas
}
