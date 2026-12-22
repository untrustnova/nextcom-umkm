<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class UpdateHeroSettingRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return $this->user() !== null;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'image' => [
                'nullable',
                'image',
                'mimes:jpg,jpeg,png,webp',
                'max:4096',
                'dimensions:min_width=400,min_height=300',
            ],
            'alt_id' => ['nullable', 'string', 'max:160'],
            'alt_en' => ['nullable', 'string', 'max:160'],
        ];
    }

    /**
     * Get custom validation messages aligned to the active locale.
     *
     * @return array<string, string>
     */
    public function messages(): array
    {
        if (app()->getLocale() === 'en') {
            return [
                'image.image' => 'The hero file must be a valid image.',
                'image.mimes' => 'The hero image must be a JPG, PNG, or WebP file.',
                'image.max' => 'The hero image must not exceed 4 MB.',
                'image.dimensions' => 'The hero image must be at least 400 × 300 pixels.',
                'alt_id.max' => 'The Indonesian alt text must not exceed 160 characters.',
                'alt_en.max' => 'The English alt text must not exceed 160 characters.',
            ];
        }

        return [
            'image.image' => 'File hero harus berupa gambar yang valid.',
            'image.mimes' => 'Format foto hero harus JPG, PNG, atau WebP.',
            'image.max' => 'Ukuran foto hero maksimal 4 MB.',
            'image.dimensions' => 'Dimensi foto hero minimal 400 × 300 piksel.',
            'alt_id.max' => 'Teks alternatif bahasa Indonesia maksimal 160 karakter.',
            'alt_en.max' => 'Teks alternatif bahasa Inggris maksimal 160 karakter.',
        ];
    }
}
