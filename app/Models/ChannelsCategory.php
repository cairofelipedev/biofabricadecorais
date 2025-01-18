<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ChannelsCategory extends Model
{
    use HasFactory;

    protected $table = 'channels_categories';
    protected $fillable = ['name'];

    public function subcategories()
    {
        return $this->hasMany(ChannelsSubcategory::class, 'category_id');
    }
}
