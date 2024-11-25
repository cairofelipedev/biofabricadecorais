<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class TechnoscientificContribution extends Model
{

    use HasFactory;

    protected $table = 'techno_scientific_contributions';

    protected $fillable = [
        'category',
        'artwork',
        'mini_description',
        'external_link',
        'publish',
    ];
}
