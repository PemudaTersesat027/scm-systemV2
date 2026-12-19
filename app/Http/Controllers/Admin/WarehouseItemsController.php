<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\WarehouseItem;
use Illuminate\Http\Request;
use Inertia\Inertia;

class WarehouseItemsController extends Controller
{
    public function index()
    {
        return Inertia::render("Admin/WarehouseItems", [
            "items" => WarehouseItem::all()
        ]);
    }

    public function store(Request $request)
    {
        $warehouseItem = WarehouseItem::create($request->all());

        return redirect()->back()->with("success","Create New Items Successfully");
    }
}
