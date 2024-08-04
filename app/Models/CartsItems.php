<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use App\Models\Carts;
use App\Models\Product;

class CartsItems extends Model
{
    use HasFactory;

    protected $table = 'carts_items';

    protected $fillable = ['cart_id', 'product_id', 'quantity'];

    public function cart()
    {
        return $this->belongsToMany(Carts::class);
    }

    public function product()
    {
        return $this->belongsTo(Product::class);
    }
}
