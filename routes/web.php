<?php

use App\Http\Controllers\Admin\DeptManagedController;
use App\Http\Controllers\Admin\ManageVehicleController;
use App\Http\Controllers\Admin\UserManagedController;
use App\Http\Controllers\Admin\WarehouseItemsController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\Start\StartController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get("/", [StartController::class, "index"])->name("home");



Route::get('Admin/Dashboard', function () {
    return Inertia::render('Admin/Dashboard');
})->middleware(['auth'])->name('admin.dashboard');

Route::get('/Admin/ManageUser', [UserManagedController::class, 'index'])->
middleware(['auth'])->name('admin.user.index');
Route::post('/Admin/ManageUser/Add', [UserManagedController::class,'store'])->middleware(['auth'])->name('admin.users.store');
Route::put('/Admin/ManageUser/Update/{id}', [UserManagedController::class,'update'])->middleware(['auth'])->name('admin.users.update');

Route::get('/Admin/ManageDept', [DeptManagedController::class, 'index'])->
middleware(['auth'])->name('admin.dept.index');

Route::get('/Admin/ManagedVehicle', [ManageVehicleController::class, 'index'])->
middleware(['auth'])->name('admin.vehicle.index');

Route::post('/Admin/ManageDept/Add', [DeptManagedController::class,'store'])->middleware(['auth'])->name('admin.departments.store');
Route::post('/Admin/ManagedVehicle/Add', [ManageVehicleController::class,'store'])->middleware(['auth'])->name('admin.vehicles.store');

Route::get('/Admin/WarehouseItems', [WarehouseItemsController::class, 'index'])->
middleware(['auth'])->name('admin.warehouse.items.index');
Route::post('/Admin/WarehouseItems/Add', [WarehouseItemsController::class,'store'])->middleware(['auth'])->name('admin.warehouse.items.store');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__ . '/auth.php';
require __DIR__ . '/warehouse.php';
