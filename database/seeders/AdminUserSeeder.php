<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class AdminUserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $admin = User::query()->firstOrNew([
            'email' => 'admin@nextcom.umkm.id',
        ]);

        $admin->forceFill([
            'name' => 'Admin UMKM',
            'password' => 'umkmindomaju2026',
            'email_verified_at' => $admin->email_verified_at ?? now(),
        ])->save();
    }
}
