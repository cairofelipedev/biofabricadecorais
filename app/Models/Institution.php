<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Institution extends Model
{
    use HasFactory;

    /**
     * The table associated with the model.
     *
     * @var string
     */
    protected $table = 'institution';

    /**
     * The attributes that are mass assignable.
     *
     * @var array
     */
    protected $fillable = [
        'name',
        'segment',
        'channels',
        'user_id',
        'hyperlink',
        'linkedin',
        'responsible',
        'description',
        'status',
    ];

    /**
     * Get the user associated with the institution.
     */
    public function user()
    {
        return $this->belongsTo(AdminUser::class, 'user_id');
    }
}
