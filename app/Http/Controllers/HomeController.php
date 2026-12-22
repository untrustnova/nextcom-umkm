<?php

namespace App\Http\Controllers;

use App\Models\HeroSetting;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    /**
     * Render the public one-page UMKM company profile.
     */
    public function __invoke(): Response
    {
        return Inertia::render('welcome', [
            'hero' => HeroSetting::toPayload(HeroSetting::current()),
        ]);
    }
}
