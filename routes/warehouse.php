<?php

use App\Http\Controllers\Warehouse\DashboardController;
use App\Http\Controllers\Warehouse\GoodsIssueController;
use App\Http\Controllers\Warehouse\GoodsReceiptController;
use App\Http\Controllers\Warehouse\ItemController;
use Illuminate\Support\Facades\Route;

Route::get("/Warehouse/Dashboard", [DashboardController::class,"index"])->middleware('auth')->name("warehouse.dashboard");

Route::get("/Warehouse/Items", [ItemController::class,"index"])->middleware('auth')->name("warehouse.item.index");

Route::get("/Warehouse/Goods-Receipt", [GoodsReceiptController::class, "index"])->middleware("auth")->name("Warehouse.goods-receipt.index");
Route::get("/Warehouse/Goods-Issue", [GoodsIssueController::class, "index"])->middleware("auth")->name("Warehouse.goods-issue.index");
