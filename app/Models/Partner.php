<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Partner extends Model
{
    use HasFactory;

    protected $fillable = [
        'category',
        'logo',
        'mini_bio',
        'photos',
        'publish',
    ];

    protected $casts = [
        'photos' => 'array',
    ];
}
