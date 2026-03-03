<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class RestorationActivitySubcategory extends Model
{
    use HasFactory;

    protected $fillable = ['name', 'category_id', 'frequency'];

    public function category()
    {
        return $this->belongsTo(RestorationActivityCategory::class, 'category_id');
    }

    public function previousActivities()
    {
        return $this->belongsToMany(
            self::class,
            'activity_relations',
            'activity_id',
            'previous_activity_id'
        );
    }

    public function nextActivities()
    {
        return $this->belongsToMany(
            self::class,
            'activity_relations',
            'previous_activity_id',
            'activity_id'
        );
    }
}
