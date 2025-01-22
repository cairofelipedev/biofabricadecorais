<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Channel extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'id_category',
        'id_subcategory',
        'definicao',
    ];

    public function category()
    {
        return $this->belongsTo(ChannelCategory::class, 'id_category');
    }

    public function subcategory()
    {
        return $this->belongsTo(ChannelSubcategory::class, 'id_subcategory');
    }
}
