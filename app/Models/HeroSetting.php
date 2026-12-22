<?php

namespace App\Models;

use Carbon\CarbonImmutable;
use Database\Factories\HeroSettingFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Facades\Storage;

/**
 * @property int $id
 * @property string|null $image_path
 * @property string|null $alt_id
 * @property string|null $alt_en
 * @property int|null $updated_by
 * @property CarbonImmutable|null $created_at
 * @property CarbonImmutable|null $updated_at
 */
class HeroSetting extends Model
{
    /** @use HasFactory<HeroSettingFactory> */
    use HasFactory;

    public const DEFAULT_IMAGE_PATH = 'images/hero-default.jpg';

    /**
     * @var list<string>
     */
    protected $fillable = [
        'image_path',
        'alt_id',
        'alt_en',
        'updated_by',
    ];

    /**
     * Get the user who last updated the hero setting.
     *
     * @return BelongsTo<User, $this>
     */
    public function updatedBy(): BelongsTo
    {
        return $this->belongsTo(User::class, 'updated_by');
    }

    /**
     * Retrieve the singleton hero setting record, if one exists.
     */
    public static function current(): ?self
    {
        return self::query()->with('updatedBy:id,name')->first();
    }

    /**
     * Resolve the public URL for the active hero image.
     */
    public function resolveImageUrl(): string
    {
        if ($this->image_path !== null && Storage::disk('public')->exists($this->image_path)) {
            return Storage::disk('public')->url($this->image_path);
        }

        return asset(self::DEFAULT_IMAGE_PATH);
    }

    /**
     * Determine whether the hero currently uses a custom uploaded image.
     */
    public function hasCustomImage(): bool
    {
        return $this->image_path !== null && Storage::disk('public')->exists($this->image_path);
    }

    /**
     * Build the public payload shared with Inertia pages.
     *
     * @return array{
     *     imageUrl: string,
     *     altId: string|null,
     *     altEn: string|null,
     *     isCustom: bool,
     *     updatedAt: string|null,
     *     updatedByName: string|null,
     * }
     */
    public static function toPayload(?self $setting): array
    {
        if ($setting === null) {
            return [
                'imageUrl' => asset(self::DEFAULT_IMAGE_PATH),
                'altId' => null,
                'altEn' => null,
                'isCustom' => false,
                'updatedAt' => null,
                'updatedByName' => null,
            ];
        }

        return [
            'imageUrl' => $setting->resolveImageUrl(),
            'altId' => $setting->alt_id,
            'altEn' => $setting->alt_en,
            'isCustom' => $setting->hasCustomImage(),
            'updatedAt' => $setting->updated_at?->toIso8601String(),
            'updatedByName' => $setting->updatedBy?->name,
        ];
    }
}
