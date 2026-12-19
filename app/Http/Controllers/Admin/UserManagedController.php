<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Departement;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class UserManagedController extends Controller
{
    public function index()
    {
        return Inertia::render("Admin/UserManaged", [
            "users" => User::all(),
            "dept" => Departement::select('nama')->get(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            "name" => "required|string|max:255",
            "email" => "required|email|unique:users,email",
            "role" => "required",
            "position" => "required",
            "departement" => "required",
            "password" => "required|min:8",
        ]);

        User::create([
            "name" => $validated["name"],
            "email" => $validated["email"],
            "role" => $validated["role"],
            "position" => $validated["position"],
            "departement" => $validated["departement"],
            "password" => Hash::make($validated["password"]),
        ]);

        return redirect()->back()->with(
            "success",
            "Registered New Users Successfully"
        );
    }

    public function update(Request $request, $id)
    {
        $user = User::findOrFail($id);

        $validated = $request->validate([
            "name" => "required|string|max:255",
            "email" => [
                "required",
                "email",
                Rule::unique('users', 'email')->ignore($user->id),
            ],
            "role" => "required",
            "position" => "required",
            "departement" => "required",
            "password" => "nullable|min:8",
        ]);

        if (!empty($validated["password"])) {
            $validated["password"] = Hash::make($validated["password"]);
        } else {
            unset($validated["password"]);
        }

        $user->update($validated);

        return redirect()->back()->with(
            "success",
            "User Updated Successfully"
        );
    }
}
