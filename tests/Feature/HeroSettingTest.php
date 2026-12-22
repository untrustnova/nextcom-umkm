<?php

use App\Models\HeroSetting;
use App\Models\User;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Inertia\Testing\AssertableInertia as Assert;

test('homepage shows the default hero photo when no custom image is stored', function () {
    Storage::fake('public');

    $response = $this->get(route('home'));

    $response
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('welcome')
            ->where('hero.isCustom', false)
            ->where('hero.altId', null)
            ->where('hero.altEn', null)
            ->where('hero.imageUrl', asset(HeroSetting::DEFAULT_IMAGE_PATH))
        );
});

test('guests are redirected to login for hero management routes', function () {
    $this->get(route('hero.edit'))->assertRedirect(route('login'));
    $this->post(route('hero.update'))->assertRedirect(route('login'));
    $this->delete(route('hero.destroy'))->assertRedirect(route('login'));
});

test('authenticated user can view the hero management page', function () {
    Storage::fake('public');
    $user = User::factory()->create();

    $response = $this->actingAs($user)->get(route('hero.edit'));

    $response
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('hero-settings/edit')
            ->where('hero.isCustom', false)
        );
});

test('authenticated user can upload a hero photo and see it on the homepage', function () {
    Storage::fake('public');
    $user = User::factory()->create();
    $file = UploadedFile::fake()->image('hero-banner.jpg', 1200, 900);

    $response = $this
        ->actingAs($user)
        ->from(route('hero.edit'))
        ->post(route('hero.update'), [
            'image' => $file,
            'alt_id' => 'Ruang layanan utama kami',
            'alt_en' => 'Our main service studio',
        ]);

    $response
        ->assertSessionHasNoErrors()
        ->assertRedirect(route('hero.edit'));

    $setting = HeroSetting::query()->first();

    expect($setting)->not->toBeNull();
    expect($setting?->image_path)->not->toBeNull();
    expect($setting?->alt_id)->toBe('Ruang layanan utama kami');
    expect($setting?->alt_en)->toBe('Our main service studio');
    expect($setting?->updated_by)->toBe($user->id);

    Storage::disk('public')->assertExists((string) $setting?->image_path);

    $this->get(route('home'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('welcome')
            ->where('hero.isCustom', true)
            ->where('hero.altId', 'Ruang layanan utama kami')
            ->where('hero.altEn', 'Our main service studio')
            ->where('hero.imageUrl', Storage::disk('public')->url((string) $setting?->image_path))
        );
});

test('replacing the hero photo deletes the previous uploaded file', function () {
    Storage::fake('public');
    $user = User::factory()->create();
    $oldFile = UploadedFile::fake()->image('old-hero.png', 1000, 750);
    $oldPath = $oldFile->store('hero', 'public');

    HeroSetting::factory()->create([
        'image_path' => $oldPath,
        'alt_id' => 'Foto lama',
        'alt_en' => 'Old photo',
        'updated_by' => $user->id,
    ]);

    $newFile = UploadedFile::fake()->image('new-hero.webp', 1200, 900);

    $this->actingAs($user)
        ->from(route('hero.edit'))
        ->post(route('hero.update'), [
            'image' => $newFile,
            'alt_id' => 'Foto baru',
            'alt_en' => 'New photo',
        ])
        ->assertSessionHasNoErrors()
        ->assertRedirect(route('hero.edit'));

    $setting = HeroSetting::query()->first();

    Storage::disk('public')->assertMissing((string) $oldPath);
    Storage::disk('public')->assertExists((string) $setting?->image_path);
});

test('updating alt texts without a new image preserves the existing uploaded photo', function () {
    Storage::fake('public');
    $user = User::factory()->create();
    $existingPath = UploadedFile::fake()->image('existing.jpg', 1000, 750)->store('hero', 'public');

    HeroSetting::factory()->create([
        'image_path' => $existingPath,
        'alt_id' => 'Alt lama',
        'alt_en' => 'Old alt',
        'updated_by' => $user->id,
    ]);

    $this->actingAs($user)
        ->from(route('hero.edit'))
        ->post(route('hero.update'), [
            'alt_id' => 'Alt diperbarui',
            'alt_en' => 'Updated alt',
        ])
        ->assertSessionHasNoErrors()
        ->assertRedirect(route('hero.edit'));

    $setting = HeroSetting::query()->first();

    expect($setting?->image_path)->toBe($existingPath);
    expect($setting?->alt_id)->toBe('Alt diperbarui');
    expect($setting?->alt_en)->toBe('Updated alt');
    Storage::disk('public')->assertExists((string) $existingPath);
});

test('invalid hero image uploads fail validation with Indonesian messages by default', function (callable $makePayload, string $expectedErrorKey, string $expectedMessage) {
    Storage::fake('public');
    $user = User::factory()->create();

    $response = $this
        ->actingAs($user)
        ->from(route('hero.edit'))
        ->post(route('hero.update'), $makePayload());

    $response
        ->assertSessionHasErrors([$expectedErrorKey => $expectedMessage])
        ->assertRedirect(route('hero.edit'));

    expect(HeroSetting::query()->count())->toBe(0);
})->with([
    'non-image file' => [
        fn () => ['image' => UploadedFile::fake()->create('document.pdf', 100, 'application/pdf')],
        'image',
        'File hero harus berupa gambar yang valid.',
    ],
    'oversized image' => [
        fn () => ['image' => UploadedFile::fake()->image('huge.jpg', 1200, 900)->size(5000)],
        'image',
        'Ukuran foto hero maksimal 4 MB.',
    ],
    'undersized dimensions' => [
        fn () => ['image' => UploadedFile::fake()->image('tiny.jpg', 200, 150)],
        'image',
        'Dimensi foto hero minimal 400 × 300 piksel.',
    ],
    'alt_id too long' => [
        fn () => ['alt_id' => str_repeat('a', 161)],
        'alt_id',
        'Teks alternatif bahasa Indonesia maksimal 160 karakter.',
    ],
]);

test('authenticated user can reset the hero photo back to default', function () {
    Storage::fake('public');
    $user = User::factory()->create();
    $existingPath = UploadedFile::fake()->image('custom.jpg', 1200, 900)->store('hero', 'public');

    $setting = HeroSetting::factory()->create([
        'image_path' => $existingPath,
        'alt_id' => 'Foto kustom',
        'alt_en' => 'Custom photo',
        'updated_by' => $user->id,
    ]);

    $response = $this
        ->actingAs($user)
        ->from(route('hero.edit'))
        ->delete(route('hero.destroy'));

    $response
        ->assertSessionHasNoErrors()
        ->assertRedirect(route('hero.edit'));

    $setting->refresh();

    expect($setting->image_path)->toBeNull();
    expect($setting->alt_id)->toBeNull();
    expect($setting->alt_en)->toBeNull();
    expect($setting->updated_by)->toBe($user->id);

    Storage::disk('public')->assertMissing((string) $existingPath);
});

test('dashboard receives the active hero payload', function () {
    Storage::fake('public');
    $user = User::factory()->create();

    $this->actingAs($user)
        ->get(route('dashboard'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('dashboard')
            ->where('hero.isCustom', false)
        );
});
