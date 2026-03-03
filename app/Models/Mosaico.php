<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Mosaico extends Model
{
    use HasFactory;
    protected $table = 'mosaico';
    protected $fillable = [
        'text',
        'image',
        'link',
        'publish',
    ];
}
