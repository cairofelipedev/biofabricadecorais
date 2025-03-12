<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class BfcProject extends Model
{
    use HasFactory;

    protected $fillable = ['name', 'partner_id', 'year'];

    public function partner()
    {
        return $this->belongsTo(Partner::class);
    }
}
