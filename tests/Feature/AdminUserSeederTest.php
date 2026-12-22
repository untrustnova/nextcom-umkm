<?php

use App\Models\User;
use Database\Seeders\AdminUserSeeder;
use Database\Seeders\DatabaseSeeder;
use Illuminate\Support\Facades\Hash;

test('database seeder creates a verified admin user that can access the dashboard', function () {
    $this->seed(DatabaseSeeder::class);

    $admin = User::query()->where('email', 'admin@nextcom.umkm.id')->first();

    expect($admin)->not->toBeNull()
        ->and($admin->name)->toBe('Admin UMKM')
        ->and($admin->email_verified_at)->not->toBeNull()
        ->and(Hash::check('umkmindomaju2026', $admin->password))->toBeTrue();

    $this->actingAs($admin)
        ->get(route('dashboard'))
        ->assertOk();
});

test('admin user seeder is idempotent and preserves existing verification timestamp', function () {
    $this->seed(AdminUserSeeder::class);

    $firstVerifiedAt = User::query()
        ->where('email', 'admin@nextcom.umkm.id')
        ->firstOrFail()
        ->email_verified_at;

    $this->travel(5)->minutes();
    $this->seed(AdminUserSeeder::class);

    $admins = User::query()->where('email', 'admin@nextcom.umkm.id')->get();

    expect($admins)->toHaveCount(1)
        ->and($admins->first()->email_verified_at?->equalTo($firstVerifiedAt))->toBeTrue()
        ->and(Hash::check('umkmindomaju2026', $admins->first()->password))->toBeTrue();
});
