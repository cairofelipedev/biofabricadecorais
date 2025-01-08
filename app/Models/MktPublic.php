<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class MktPublic extends Model
{
    use HasFactory;
    protected $table = 'mkt_public';
    protected $fillable = ['name'];

    public function posts()
    {
        return $this->hasMany(MktPost::class, 'public_id');
    }
}
