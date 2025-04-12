<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class InsuranceSubmission extends Model
{
    use HasFactory;

    protected $fillable = ['cart_id', 'payload'];

    protected $casts = [
        'payload' => 'json'
    ];
}
