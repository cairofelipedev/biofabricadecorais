<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ChannelSubcategory extends Model
{
    use HasFactory;

    protected $table = 'channels_subcategories';
    protected $fillable = ['category_id', 'name'];

    public function category()
    {
        return $this->belongsTo(ChannelCategory::class, 'category_id');
    }

    public function mktPosts()
    {
        return $this->belongsToMany(MktPost::class, 'mkt_post_channel_subcategory');
    }
}
