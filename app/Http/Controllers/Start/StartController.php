<?php

namespace App\Http\Controllers\Start;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class StartController extends Controller
{
    public function index()
    {
        if (!User::query()->exists()) {
            return redirect()->route('register');
        }

        return Inertia::render('Welcome');
    }

    public function register()
    {
        // Jika user sudah ada, registrasi ditutup
        if (User::query()->exists()) {
            return redirect()->route('login');
        }

        return Inertia::render('Auth/Register');
    }

    public function login()
    {
        // Jika belum ada user, wajib registrasi dahulu
        if (!User::query()->exists()) {
            return redirect()->route('register');
        }

        return Inertia::render('Auth/Login');
    }
}
