<?php

namespace App\Http\Controllers;

use App\Http\Requests\UpdateHeroSettingRequest;
use App\Models\HeroSetting;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class HeroSettingController extends Controller
{
    /**
     * Show the hero image management page.
     */
    public function edit(): Response
    {
        return Inertia::render('hero-settings/edit', [
            'hero' => HeroSetting::toPayload(HeroSetting::current()),
        ]);
    }

    /**
     * Upload a replacement hero image or update its localized alt texts.
     */
    public function update(UpdateHeroSettingRequest $request): RedirectResponse
    {
        $setting = HeroSetting::query()->first() ?? new HeroSetting;
        $previousPath = $setting->image_path;
        $newPath = null;

        if ($request->hasFile('image')) {
            $storedPath = $request->file('image')?->store('hero', 'public');

            if (is_string($storedPath)) {
                $newPath = $storedPath;
                $setting->image_path = $newPath;
            }
        }

        $altId = $request->validated('alt_id');
        $altEn = $request->validated('alt_en');

        $setting->alt_id = is_string($altId) && trim($altId) !== '' ? trim($altId) : null;
        $setting->alt_en = is_string($altEn) && trim($altEn) !== '' ? trim($altEn) : null;
        $setting->updated_by = $request->user()?->id;
        $setting->save();

        if ($newPath !== null && $previousPath !== null && $previousPath !== $newPath) {
            Storage::disk('public')->delete($previousPath);
        }

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => app()->getLocale() === 'en'
                ? 'Hero photo saved.'
                : 'Foto hero berhasil disimpan.',
        ]);

        return back();
    }

    /**
     * Reset the hero image back to the default starter image.
     */
    public function destroy(Request $request): RedirectResponse
    {
        $setting = HeroSetting::query()->first();

        if ($setting !== null) {
            $previousPath = $setting->image_path;

            $setting->forceFill([
                'image_path' => null,
                'alt_id' => null,
                'alt_en' => null,
                'updated_by' => $request->user()?->id,
            ])->save();

            if ($previousPath !== null) {
                Storage::disk('public')->delete($previousPath);
            }
        }

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => app()->getLocale() === 'en'
                ? 'Hero photo reset to default.'
                : 'Foto hero dikembalikan ke default.',
        ]);

        return back();
    }
}
