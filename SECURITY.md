# Kebijakan Keamanan (Security Policy)

## Versi yang Didukung

Pembaruan keamanan diberikan untuk versi berikut:

| Versi   | Status Dukungan             |
| :------ | :-------------------------- |
| `1.x`   | :white_check_mark: Didukung |
| `< 1.0` | :x: Tidak didukung          |

## Melaporkan Kerentanan

> [!IMPORTANT]
> **Jangan melaporkan celah keamanan melalui Issue publik GitHub.** Laporan publik dapat membahayakan pengguna lain sebelum perbaikan tersedia.

Silakan laporkan kerentanan keamanan secara pribadi melalui salah satu jalur berikut:

1. **GitHub Private Vulnerability Reporting**
   Buka tab **Security → Report a vulnerability** pada repositori ini (jika diaktifkan).
2. **Email pengelola**
   Kirim detail laporan ke `halo@usahaanda.example.com` _(ganti dengan alamat email keamanan resmi Anda sebelum memublikasikan repositori)_.

Sertakan informasi berikut agar kami dapat menindaklanjuti lebih cepat:

- Deskripsi singkat kerentanan dan potensi dampaknya.
- Langkah reproduksi (_proof of concept_), URL/endpoint terkait, dan tangkapan layar bila relevan.
- Versi proyek, PHP, dan konfigurasi environment yang relevan _(tanpa menyertakan `.env`, password, atau API key)_.

### Estimasi Tindak Lanjut

| Tahap                            | Target Waktu                          |
| :------------------------------- | :------------------------------------ |
| Konfirmasi penerimaan laporan    | Maksimal `3 hari kerja`               |
| Triase & reproduksi masalah      | Maksimal `7 hari kerja`               |
| Rilis perbaikan untuk isu kritis | Secepat mungkin setelah terverifikasi |

---

## Praktik Keamanan Bawaan

| Area                  | Implementasi                                                                                                                                                                                                                          |
| :-------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Autentikasi**       | Laravel Fortify dengan rate limiting (`login`, `two-factor`, `passkeys`), 2FA (TOTP), verifikasi email, dan WebAuthn passkeys.                                                                                                        |
| **Upload File**       | Validasi `image`, `mimes:jpg,jpeg,png,webp`, `max:4096`, `dimensions:min_width=400,min_height=300`, nama file acak oleh Laravel Storage, dan penghapusan file lama setelah transaksi simpan berhasil.                                 |
| **Proteksi Web**      | Proteksi CSRF bawaan Laravel, escaping output React/Blade, `$fillable` eksplisit pada model `HeroSetting`, dan otorisasi `auth` + `verified` pada route dashboard.                                                                    |
| **Cookie**            | Hanya cookie preferensi non-sensitif (`appearance`, `sidebar_state`, `locale`) yang dikecualikan dari enkripsi; seluruh cookie sesi & autentikasi tetap terenkripsi.                                                                  |
| **Container & Nginx** | `.dockerignore` mengecualikan `.env` dan database lokal, `expose_php = Off`, header keamanan (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`), serta pemblokiran akses dotfile kecuali `/.well-known` untuk passkeys. |

---

## Checklist Keamanan Sebelum Production

> [!WARNING]
> Pastikan seluruh poin berikut sudah dipenuhi sebelum memasang website ke server publik:

- Set `APP_ENV=production` dan `APP_DEBUG=false` di `.env`.
- Generate `APP_KEY` baru yang unik di server production (`php artisan key:generate`).
- Gunakan **HTTPS** (TLS) agar cookie sesi, login, dan **WebAuthn passkeys** bekerja dengan aman.
- Jangan gunakan kredensial pengembangan atau akun uji coba default; segera **revoke** App Password / API key jika pernah tampil di log atau terminal.
- Gunakan provider email API (`Resend`, `Postmark`, dsb.) atau SMTP resmi yang aman serta simpan kredensial hanya di environment secret/server.
- Pastikan `composer audit` dan `npm audit` rutin dijalankan sebelum rilis.
- Tinjau kembali apakah registrasi publik (`Features::registration()` di `config/fortify.php`) perlu dimatikan setelah akun admin utama dibuat.
