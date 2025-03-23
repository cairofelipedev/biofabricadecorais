<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class JourneyBiotourist extends Model
{
    use HasFactory;

    protected $table = 'journey_biotourists'; // Nome da tabela no banco

    protected $fillable = [
        'client_id',
        'experience',
        'send_guide',
    ];

    protected $casts = [
        'send_guide' => 'boolean',
    ];

    /**
     * Relacionamento com o cliente (Cliente pertence à jornada).
     */
    public function client()
    {
        return $this->belongsTo(Client::class);
    }

    /**
     * Relacionamento com o produto (experiência do bioturista).
     */
    public function experienceData()
    {
        return $this->belongsTo(Product::class, 'experience');
    }
}
