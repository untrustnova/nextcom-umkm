<?php

namespace Database\Factories;

use App\Models\HeroSetting;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<HeroSetting>
 */
class HeroSettingFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'image_path' => null,
            'alt_id' => null,
            'alt_en' => null,
            'updated_by' => null,
        ];
    }

    /**
     * Indicate that the hero setting has a custom image path.
     */
    public function withImage(string $path = 'hero/sample.jpg'): static
    {
        return $this->state(fn (array $attributes): array => [
            'image_path' => $path,
            'alt_id' => 'Foto hero contoh',
            'alt_en' => 'Sample hero photo',
            'updated_by' => User::factory(),
        ]);
    }
}
