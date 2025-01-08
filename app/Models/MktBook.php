<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class MktBook extends Model
{
    use HasFactory;
    protected $table = 'mkt_book';
    protected $fillable = ['name'];

    public function posts()
    {
        return $this->hasMany(MktPost::class, 'book_id');
    }
}
