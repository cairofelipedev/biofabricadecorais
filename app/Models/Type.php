<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Type extends Model
{
    use HasFactory;

    protected $fillable = ['name', 'main_type_id'];

    public function mainType()
    {
        return $this->belongsTo(MainType::class);
    }
}
