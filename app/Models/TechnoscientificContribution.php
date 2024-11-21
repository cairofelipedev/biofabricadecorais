<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class TechnoscientificContribution extends Model
{
    use HasFactory;

    protected $fillable = [
        'category',
        'art',
        'description',
        'link',
        'publish',
    ];
}
