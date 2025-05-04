<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Banner extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'subtitle',
        'image',
        'btn_name',
        'btn_link',
        'publish',
        'image_desktop',
        'image_mobile',
        'page',
    ];
}
