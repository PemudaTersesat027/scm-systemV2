<?php

namespace App\Http\Controllers\Warehouse;

use App\Http\Controllers\Controller;
use App\Models\WarehouseItem;
use Illuminate\Http\Request;
use Inertia\Inertia;

class GoodsIssueController extends Controller
{
    public function index()
    {
        return Inertia::render("Warehouse/GoodsIssue",[
            "items" => WarehouseItem::all()
        ]);
    }
}
