<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class PublicCategory extends Model
{
    use HasFactory;

    protected $table = 'public_categories';
    protected $fillable = ['name'];

    public function subcategories()
    {
        return $this->hasMany(PublicSubcategory::class, 'category_id');
    }
}
