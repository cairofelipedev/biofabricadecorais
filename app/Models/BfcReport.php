<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class BfcReport extends Model
{
    use HasFactory;

    protected $fillable = [
        'art',
        'description',
        'link',
        'publish',
    ];
}
