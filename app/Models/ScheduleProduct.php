<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use App\Models\Booking;


class ScheduleProduct extends Model
{
    use HasFactory;
    protected $table = 'schedule_product';

    public function getBookingsProduct(int $id){
        return Booking::where('schedule_product_id', $id);
    }
}
