<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class RestorationActivity extends Model
{
    use HasFactory;

    /**
     * Nome da tabela associada ao modelo.
     *
     * @var string
     */
    protected $table = 'restoration_activities';

    /**
     * Os atributos que podem ser atribuídos em massa.
     *
     * @var array
     */
    protected $fillable = [
        'description',
        'start_date',
        'end_date',
        'geolocation',
        'images',
        'category_id',
        'user_id',
        'subcategory_id',
        'type',
        'observations',
        'lote',
    ];

    /**
     * Relacionamento com a categoria da atividade.
     * Uma atividade pertence a uma categoria.
     *
     * @return \Illuminate\Database\Eloquent\Relations\BelongsTo
     */
    public function category()
    {
        return $this->belongsTo(RestorationActivityCategory::class, 'category_id');
    }

    /**
     * Relacionamento com o usuário que criou a atividade.
     * Uma atividade pertence a um usuário.
     *
     * @return \Illuminate\Database\Eloquent\Relations\BelongsTo
     */
    public function user()
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    public function setImagesAttribute($images)
    {
        $this->attributes['images'] = json_encode($images);
    }

    public function getImagesAttribute($images)
    {
        return json_decode($images, true);
    }

    public function subcategory()
    {
        return $this->belongsTo(RestorationActivitySubcategory::class, 'subcategory_id');
    }
}
