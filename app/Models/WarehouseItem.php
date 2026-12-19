<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class WarehouseItem extends Model
{
    protected $fillable = [
        "name",
        "part_number",
        "sub_part_number",
        "brand",
        "unit",
        "stock",
        "location_id",
    ];
}
