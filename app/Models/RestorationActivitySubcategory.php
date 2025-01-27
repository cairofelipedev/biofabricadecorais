<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class RestorationActivitySubcategory extends Model
{
    use HasFactory;

    // Nome da tabela no banco de dados
    protected $table = 'restoration_activity_subcategories';

    // Atributos que podem ser preenchidos via mass-assignment
    protected $fillable = [
        'category_id',
        'name',
        'allow_description',
        'allow_geolocation',
        'allow_lote',
        'allow_images',
        'frequency', // Nova coluna
    ];

    // Relacionamento com a categoria
    public function category()
    {
        return $this->belongsTo(RestorationActivityCategory::class, 'category_id');
    }
}
