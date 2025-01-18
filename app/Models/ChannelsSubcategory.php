<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ChannelsSubcategory extends Model
{
    use HasFactory;

    protected $table = 'channels_subcategories';
    protected $fillable = ['category_id', 'name'];

    public function category()
    {
        return $this->belongsTo(ChannelsCategory::class, 'category_id');
    }
}
