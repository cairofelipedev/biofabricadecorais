<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class PublicSubcategory extends Model
{
    use HasFactory;

    protected $table = 'public_subcategories';
    protected $fillable = ['category_id', 'name'];

    public function category()
    {
        return $this->belongsTo(PublicCategory::class, 'category_id');
    }
}
