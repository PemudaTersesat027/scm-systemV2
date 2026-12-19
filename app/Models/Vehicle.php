<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Vehicle extends Model
{
    protected $fillable = [
        "company_id",
        "police_id",
        "brand",
        "type",
        "categories",
    ];
}
