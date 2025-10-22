<?php

namespace App\Http\Controllers;

use Inertia\Inertia;

abstract class Controller
{
    public function dashboard()
    {
        return Inertia::render('dashboard');
    }
}
