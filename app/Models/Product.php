<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class Product extends Model
{
    use HasFactory;
    protected $table = 'product';

    // protected $fillable = [
    //     'name',
    //     'type',
    //     'value',
    //     'description',
    //     'img',
    //     'images',
    //     'file',
    //     'publication',
    // ];

    public static function getProdutoByType(int $type): object
    {
        return self::query()
            ->select('id', 'name', 'description', 'value', 'img')
            ->where('type', $type)
            ->get();
    }

    public function setImagesAttribute($images)
    {
        $this->attributes['images'] = json_encode($images);
    }

    public function getImagesAttribute($images)
    {
        return json_decode($images, true);
    }

    protected static function boot()
    {
        parent::boot();

        static::saving(function ($product) {
            $product->slug = Str::slug($product->name, '-');
        });
    }
}
