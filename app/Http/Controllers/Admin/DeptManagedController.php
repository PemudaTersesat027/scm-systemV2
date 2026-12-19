<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Departement;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DeptManagedController extends Controller
{
    public function index()
    {
        return Inertia::render("Admin/DepartemenManaged", [
            "departments" => Departement::all(),
            "users" => User::all(),
        ]);
    }

    public function store (Request $request) {

    $validated = $request->validate([
        "name"=> "string|required",
        "code" => "string|required",
        ]);

        Departement::create([
            "nama"=> $validated["name"],
            "code"=> $validated["code"],
        ]);

        return redirect()->back()->with("success","Departement created successfully");
    }
}
