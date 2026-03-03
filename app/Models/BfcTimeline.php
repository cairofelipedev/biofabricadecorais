<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class BfcTimeline extends Model
{
    use HasFactory;

    protected $table = 'bfc_timeline';
    
    // protected $fillable = [
    //     'art',
    //     'description',
    //     'publish',
    // ];
}
