<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class RestorationActivityEntryType extends Model
{
    use HasFactory;

    protected $fillable = ['activity_id', 'type'];

    public function activity()
    {
        return $this->belongsTo(RestorationActivitySubcategory::class, 'activity_id');
    }
}
