# Changelog

Seluruh perubahan penting pada proyek **Company Profile UMKM Starter** didokumentasikan di file ini.

Format mengacu pada [Keep a Changelog](https://keepachangelog.com/id/1.1.0/), dan penomoran versi mengikuti [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Planned

- Dukungan pengembangan ke mode multi-halaman (halaman detail layanan & portofolio terpisah) jika dibutuhkan.
- Opsi CRUD dinamis tambahan untuk daftar layanan, portofolio, dan testimoni dari dashboard admin.

## [1.1.0] - 2026-12-22

### Added

- Dukungan deploy Vercel serverless via `api/index.php`, `vercel.json` (`vercel-php@0.9.0`), `.vercelignore`, dan `trustProxies(at: '*')` di `bootstrap/app.php`.
- `Dockerfile.singleimg` (single-stage all-in-one PHP 8.5 + Composer + Node + Nginx + Supervisor) sebagai alternatif dari multi-stage `Dockerfile`.
- `AdminUserSeeder` idempotent (`database/seeders/AdminUserSeeder.php`) yang dihubungkan ke `DatabaseSeeder` untuk membuat akun admin terverifikasi (`email_verified_at` terisi otomatis lewat `forceFill()`), lengkap dengan pengujian Pest di `tests/Feature/AdminUserSeederTest.php`.

### Changed

- Mengubah `search_path` koneksi PostgreSQL (`pgsql`) di `config/database.php` dari `public` menjadi `laravel` agar tabel aplikasi terpisah dari schema publik Supabase Data API.
- Mengganti seeding default `test@example.com` di `DatabaseSeeder` dengan `AdminUserSeeder::class` agar proses `php artisan db:seed` aman dijalankan berulang.

### Fixed

- Memperbaiki kegagalan build Vercel (`php: command not found` pada `@laravel/vite-plugin-wayfinder`) dengan meng-commit output Wayfinder (`resources/js/actions`, `resources/js/routes`, `resources/js/wayfinder`), mengabaikannya dari `fmt.ignorePatterns`, serta melewati plugin Wayfinder di `vite.config.ts` ketika `VERCEL=1`.

## [1.0.0] - 2026-12-22

### Added

- **Halaman publik one-page responsif** (`resources/js/pages/welcome.tsx`) dengan smooth scrolling (`lenis`) dan animasi berbasis `motion` yang menghormati `prefers-reduced-motion`.
- **Hero section full-bleed** dengan gradasi blur progresif dari kiri ke kanan (kiri full blur, tengah memudar, kanan foto tajam) serta scrim adaptif untuk mode terang dan gelap.
- **Navbar mengambang (floating oval)** yang berubah menjadi pill `rounded-full` saat di-scroll, grid 3 kolom agar menu tepat di tengah, 1 dropdown `Profil` non-portal (bebas konflik dengan `lenis`), animasi hover garis bawah, ikon `lucide-react`, serta tombol garis dua (`=`) untuk menu Bahasa, Tema, dan Login/Dashboard.
- **Bento grid Selected Works** (`4×4` pada desktop tanpa celah kosong) lengkap dengan **8 foto dummy lokal** (`public/images/work-01.jpg` hingga `work-08.jpg`), overlay judul di kiri bawah & ikon expand di kanan bawah saat hover, serta modal detail proyek.
- **Section layanan & interaksi** meliputi Tentang, Layanan dengan filter kategori + modal detail + tombol WhatsApp otomatis, Alur Kerja 4 tahap, Testimoni interaktif (berlabel contoh), FAQ beranimasi (`AnimatePresence`), dan Kontak (WhatsApp + salin email).
- **Footer 4 kolom lengkap** dengan ikon, animasi hover, baris `All rights reserved.`, serta modal bilingual untuk **Privacy Policy**, **Terms of Service (TOS)**, dan **License (MIT)**.
- **Dwibahasa instan (`ID` default / `EN`)** menggunakan **Zustand** (`localStorage` + cookie `locale`) dan middleware `HandleLocale` tanpa refresh halaman.
- **Tema Light / Dark / System** dengan palet warna OKLCH netral universal, otomatis mengikuti OS pengunjung, serta tombol matahari/bulan langsung klik tanpa dropdown.
- **CRUD Foto Hero di Dashboard Admin** (`HeroSetting`, `HeroSettingController`, `UpdateHeroSettingRequest`, `resources/js/pages/hero-settings/edit.tsx`) dengan drag & drop, validasi `JPG/PNG/WebP` (maks `4 MB`, min `400 × 300 px`), pratinjau langsung, alt text `ID`/`EN`, penghapusan file lama otomatis, dan reset ke foto default.
- **Autentikasi lengkap berbasis Laravel Fortify** dengan layout split modern (`auth-split-layout.tsx`), mendukung Login, Register, Forgot/Reset Password, Email Verification, 2FA, dan Passkeys dengan teks bilingual `ID`/`EN`.
- **Notifikasi email verifikasi & reset password dwibahasa** (`ID`/`EN`) lewat `VerifyEmail::toMailUsing()` dan `ResetPassword::toMailUsing()` di `AppServiceProvider`.
- **Penguncian scroll background otomatis** pada seluruh modal `Dialog` dan `Sheet` (kombinasi `data-lenis-prevent`, `overscroll-contain`, dan `MutationObserver` untuk `lenis.stop()`/`start()`).
- **Konfigurasi Mailpit** sebagai mailer default lokal pada `.env` dan `.env.example`, disertai preset komentar Gmail SMTP (`MAIL_SCHEME=smtps`, port `465`).
- **Infrastruktur Docker & CI/CD**: multi-stage `Dockerfile` (PHP 8.5, Node 22/Wayfinder, Nginx, Supervisor), `.dockerignore`, konfigurasi Nginx/PHP/Supervisor/entrypoint, `compose.yaml` (`app`, `mailpit`, profil opsional `queue` & `mysql`), workflow CI (`.github/workflows/tests.yml`), dan workflow CD ke `ghcr.io` (`.github/workflows/cd.yml`).
- **Pengujian Pest** untuk `HeroSettingTest`, `LocaleTest`, dan `AuthMailNotificationTest`.
- **Dokumentasi proyek**: `README.md`, `CHANGELOG.md`, `CODE_OF_CONDUCT.md`, dan `SECURITY.md`.

### Changed

- Menghapus dependensi font eksternal `bunny('Instrument Sans')` dari `vite.config.ts` dan `@fonts` dari `app.blade.php` karena `@fontsource-variable/outfit` sudah dibundel lokal.
- Memperbarui `vite.config.ts` agar `vp check` mengabaikan direktori non-source (`.agents`, `.claude`, `.hermes`, `skills`, dll.) sehingga CI lulus tanpa warning.
- Memperbarui tema `sonner` toast agar mengikuti `resolvedAppearance` dari `useAppearance` dan memasang `useFlashToast()` di `app-layout.tsx`.

### Fixed

- Memperbaiki bug dropdown navbar yang tersangkut di bagian atas halaman saat di-scroll dengan mengganti menu portal modal menjadi dropdown anchored non-portal relatif terhadap `<header>` yang `fixed`.
- Memperbaiki listener perubahan tema OS pada `use-appearance.tsx` agar memanggil `notify()` saat tema sistem berubah.
- Memperbaiki duplikasi `tabIndex` pada form login dan menambahkan `as="button"` pada tombol keluar di halaman verifikasi email.
- Memisahkan mount volume SQLite di `compose.yaml` ke `/var/www/html/database/sqlite` agar migrasi baru dari container image tidak tertutup volume lama.

### Security

- Mengaktifkan validasi MIME, dimensi, dan ukuran file pada upload foto hero serta pembersihan file lama hanya setelah penyimpanan database berhasil.
- Menjaga akses `/.well-known` pada konfigurasi Nginx untuk endpoint WebAuthn passkeys sembari memblokir dotfile tersembunyi lainnya.
- Menambahkan `client_max_body_size 10M`, header keamanan HTTP dasar (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`), dan `.dockerignore` untuk mencegah `.env` masuk ke image container.
