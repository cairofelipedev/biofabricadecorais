<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use App\Models\CartSItems;
use App\Models\User;

class Carts extends Model
{
    use HasFactory;

    protected $fillable = ['user_id', 'session_id'];

    public function items()
    {
        return $this->hasMany(CartSItems::class, 'cart_id', 'id')
                    ->join('product as p', 'p.id', '=', 'product_id')
                    ->select('carts_items.id', 'product_id', 'quantity', 'p.name');
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
