<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class MktPost extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'book_id',
        'public_id',
        'type',
        'date_start',
        'date_end',
        'status'
    ];

    public function book()
    {
        return $this->belongsTo(MktBook::class, 'book_id');
    }

    public function public()
    {
        return $this->belongsTo(MktPublic::class, 'public_id');
    }

    public function channelSubcategories()
    {
        return $this->belongsToMany(ChannelSubcategory::class, 'mkt_post_channel_subcategory');
    }
}
