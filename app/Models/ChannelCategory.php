<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ChannelCategory extends Model
{
    use HasFactory;

    protected $table = 'channels_categories';
    protected $fillable = ['name'];

    public function subcategories()
    {
        return $this->hasMany(ChannelSubcategory::class, 'category_id');
    }
}
