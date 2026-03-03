<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Project extends Model
{
    use HasFactory;

    protected $fillable = [
        'funder',
        'segment',
        'channels',
        'user_id',
        'hyperlink',
        'announcement',
        'funding',
        'calls',
        'benefits',
        'deadline',
        'focus',
        'difficulty',
        'location',
        'description',
        'status',
        'responsible'
    ];

    // protected $casts = [
    //     'funding' => 'decimal:2',
    //     'deadline' => 'date',
    // ];

    public function user()
    {
        return $this->belongsTo(AdminUser::class, 'user_id');
    }
}
