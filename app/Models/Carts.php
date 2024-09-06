<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use App\Models\CartsItems;
use App\Models\User;

class Carts extends Model
{
    use HasFactory;

    protected $fillable = ['user_id', 'session_id'];

    public function items()
    {
        return $this->hasMany(CartsItems::class, 'cart_id', 'id')
            ->join('product as p', 'p.id', '=', 'product_id')
            ->select('carts_items.id', 'product_id', 'quantity', 'p.name', 'p.img', 'p.value', 'p.type');
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function getTotalValueAttribute()
    {
        return $this->items->sum(function ($item) {
            return $item->quantity * $item->value;
        });
    }
}
