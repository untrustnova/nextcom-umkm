<?php

use App\Http\Controllers\HeroSettingController;
use App\Http\Controllers\HomeController;
use App\Models\HeroSetting;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', HomeController::class)->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', fn () => Inertia::render('dashboard', [
        'hero' => HeroSetting::toPayload(HeroSetting::current()),
    ]))->name('dashboard');

    Route::get('dashboard/hero', [HeroSettingController::class, 'edit'])->name('hero.edit');
    Route::post('dashboard/hero', [HeroSettingController::class, 'update'])->name('hero.update');
    Route::delete('dashboard/hero', [HeroSettingController::class, 'destroy'])->name('hero.destroy');
});

require __DIR__.'/settings.php';
