<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Vehicle;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ManageVehicleController extends Controller
{
    public function index()
    {
        return Inertia::render("Admin/VehicleManaged", [
            "vehicles" => Vehicle::all(),
        ]);
    }

    public function store(Request $request)
    {
        $vehicle = Vehicle::create($request->all());
    }
}
