<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class BfcReport extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'artwork',
        'mini_description',
        'original_link',
        'publish',
        'price',
        'partner_ids',
        'publish_date',
        'country',
        'city',
    ];

    protected $casts = [
        'publish' => 'boolean',
        'partner_ids' => 'array', // Garante que os IDs dos parceiros sejam tratados como array
    ];

    public function setPartnerIdsAttribute($value)
    {
        $this->attributes['partner_ids'] = json_encode($value); // Salva como JSON no banco
    }

    public function getPartnerIdsAttribute($value)
    {
        return json_decode($value, true) ?: []; // Retorna como array
    }
}
