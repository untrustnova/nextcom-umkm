# Company Profile UMKM Starter

![Laravel 13](https://img.shields.io/badge/Laravel-13-FF2D20?style=flat-square&logo=laravel&logoColor=white)
![PHP 8.5](https://img.shields.io/badge/PHP-8.5-777BB4?style=flat-square&logo=php&logoColor=white)
![React 19](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)
![Inertia.js v3](https://img.shields.io/badge/Inertia.js-v3-9553E9?style=flat-square&logo=inertia&logoColor=white)
![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![License: MIT](https://img.shields.io/badge/License-MIT-black?style=flat-square)

> Starter template **company profile satu halaman (one-page)** untuk UMKM berbasis **Laravel 13 + Inertia.js v3 + React 19 + Tailwind CSS v4**. Dirancang netral, responsif, mendukung mode terang/gelap otomatis, dwibahasa **ID / EN** tanpa refresh halaman, dilengkapi CRUD foto hero di dashboard admin, Mailpit, Docker Compose, serta GitHub Actions CI/CD.

---

## Daftar Isi

- [Fitur Utama](#fitur-utama)
- [Tech Stack](#tech-stack)
- [Struktur File Penting](#struktur-file-penting)
- [Instalasi Lokal](#instalasi-lokal)
- [Menjalankan dengan Docker](#menjalankan-dengan-docker)
- [Deploy ke Vercel](#deploy-ke-vercel)
- [Konfigurasi Mailer](#konfigurasi-mailer)
- [Panduan Kustomisasi Cepat](#panduan-kustomisasi-cepat)
- [Pengujian & Kualitas Kode](#pengujian--kualitas-kode)
- [CI/CD (GitHub Actions)](#cicd-github-actions)
- [Dokumentasi Terkait](#dokumentasi-terkait)
- [Lisensi](#lisensi)

---

## Fitur Utama

| Kategori           | Fitur                        | Keterangan                                                                                                                                                                                                                 |
| :----------------- | :--------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Landing Page**   | One-page company profile     | Hero full-bleed dengan gradasi blur kiri-ke-kanan, Tentang, Layanan + filter kategori & modal detail, Alur Kerja, Bento Grid Portofolio (8 foto dummy + modal), Testimoni interaktif, FAQ beranimasi, dan Kontak WhatsApp. |
| **Navigasi**       | Floating oval navbar         | Fixed header yang berubah menjadi pill oval saat di-scroll, 1 dropdown `Profil`, menu garis dua (`=`) berisi Bahasa, Tema, & Login/Dashboard, serta animasi hover halus di navbar dan footer.                              |
| **Footer & Legal** | Privacy Policy, TOS, License | Footer 4 kolom dengan modal dokumen legal bilingual (`ID`/`EN`), teks MIT License, dan baris `All rights reserved.`                                                                                                        |
| **Dwibahasa**      | `ID` (default) & `EN`        | Pergantian bahasa instan via **Zustand** tanpa refresh halaman, tersimpan di `localStorage` dan cookie `locale` agar SSR `<html lang>` tetap sinkron.                                                                      |
| **Tema**           | Light / Dark / System        | Otomatis mengikuti preferensi OS pengunjung; tombol matahari/bulan langsung mengganti tema tanpa dropdown.                                                                                                                 |
| **CRUD Admin**     | Manajemen Foto Hero          | Upload/ganti foto hero (`JPG`, `PNG`, `WebP`, maks `4 MB`, min `400 × 300 px`), pratinjau langsung, drag & drop, alt text `ID`/`EN`, hapus file lama otomatis, dan reset ke foto default.                                  |
| **Autentikasi**    | Laravel Fortify              | Login, Register, Forgot/Reset Password, Email Verification (notifikasi email bilingual `ID`/`EN`), 2FA (TOTP), dan Passkeys (WebAuthn) dalam layout split modern.                                                          |
| **Scroll & UX**    | Smooth scroll + Modal lock   | Scroll halus menggunakan **Lenis** (menghormati `prefers-reduced-motion`) dan penguncian scroll background otomatis pada semua `Dialog` & `Sheet`.                                                                         |

---

## Tech Stack

| Lapisan            | Teknologi                                                                                                                                         |
| :----------------- | :------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Backend**        | PHP `8.5`, Laravel `13`, Laravel Fortify, Laravel Wayfinder, Inertia Laravel `v3`                                                                 |
| **Frontend**       | React `19`, TypeScript `5.9`, Inertia React `v3`, Tailwind CSS `v4`, Vite+ (`vp`)                                                                 |
| **UI & Interaksi** | shadcn/ui (`radix-nova`), Radix UI, `lucide-react`, `motion` (`v15`), `lenis` (`v1.3`), `zustand` (`v5`), `sonner`, `@fontsource-variable/outfit` |
| **Testing & Lint** | Pest `5`, Larastan/PHPStan `3`, Laravel Pint `1.33`, `vp check` (Oxlint + Oxfmt)                                                                  |
| **Infrastruktur**  | Multi-stage Dockerfile (`php:8.5-fpm-alpine` + Nginx + Supervisor), Docker Compose, Mailpit, GitHub Actions (CI + CD ke `ghcr.io`)                |

---

## Struktur File Penting

```text
├── app/
│   ├── Http/
│   │   ├── Controllers/
│   │   │   ├── HeroSettingController.php   # CRUD upload & reset foto hero
│   │   │   └── HomeController.php          # Landing page publik
│   │   ├── Middleware/
│   │   │   ├── HandleAppearance.php        # Sinkronisasi cookie tema SSR
│   │   │   └── HandleLocale.php            # Sinkronisasi cookie bahasa SSR (default: id)
│   │   └── Requests/
│   │       └── UpdateHeroSettingRequest.php
│   ├── Models/HeroSetting.php
│   └── Providers/AppServiceProvider.php    # Notifikasi email verifikasi & reset ID/EN
├── database/
│   └── seeders/AdminUserSeeder.php         # Seeder akun admin terverifikasi (idempotent)
├── docker/
│   ├── entrypoint.sh                       # Init storage, symlink, sqlite, migrate, cache
│   ├── nginx/default.conf                  # Front controller, limit 10M, /.well-known
│   ├── php/custom.ini                      # Batas upload 8M/10M & OPcache
│   └── supervisor/supervisord.conf         # php-fpm + nginx
├── public/images/
│   ├── hero-default.jpg                    # Foto hero bawaan
│   └── work-01.jpg ... work-08.jpg         # 8 foto dummy Bento Grid Selected Works
├── resources/
│   ├── css/app.css                         # Token warna OKLCH universal (light + dark)
│   └── js/
│       ├── data/site-content.ts            # Seluruh teks profil, layanan, karya, legal, auth (ID/EN)
│       ├── stores/use-locale-store.ts      # Store Zustand bahasa instan tanpa reload
│       ├── components/profile/             # Komponen section one-page (header, hero, dst.)
│       └── pages/
│           ├── welcome.tsx                 # Halaman publik utama
│           ├── dashboard.tsx               # Ringkasan admin & status foto hero
│           ├── hero-settings/edit.tsx      # Form upload & pratinjau foto hero
│           └── auth/                       # Login, register, reset, verify, 2FA, confirm
├── .github/workflows/
│   ├── tests.yml                           # CI: lint, typecheck, test, docker build check
│   └── cd.yml                              # CD: build & push image ke ghcr.io
├── compose.yaml                            # app + mailpit (+ profil queue & mysql)
├── Dockerfile                              # Multi-stage build (vendor, assets, runtime)
├── Dockerfile.singleimg                    # Single-stage all-in-one build
├── api/index.php                           # Entrypoint serverless Vercel
├── vercel.json                             # Konfigurasi routing & runtime vercel-php@0.9.0
└── .vercelignore
```

---

## Instalasi Lokal

### Prasyarat

- **PHP** `>= 8.3` (disarankan `8.5`) dengan ekstensi `mbstring`, `pdo_sqlite`, `gd`, `intl`, `zip`, `bcmath`, `exif`
- **Composer** `v2`
- **Node.js** `>= 22` & `npm` _(atau `bun`)_
- **Mailpit** _(opsional, untuk menangkap email verifikasi/reset di lokal)_

### Langkah-langkah

1. **Clone repository & masuk ke folder proyek**

    ```bash
    git clone https://github.com/untrustnova/nextcom-umkm.git
    cd nextcom-umkm
    ```

2. **Jalankan setup otomatis**

    ```bash
    composer setup
    ```

    > Perintah `composer setup` menjalankan `composer install`, menyalin `.env.example` ke `.env`, membuat `APP_KEY`, menjalankan migrasi database, menginstall dependency npm, dan membangun asset Vite.

3. **Hubungkan symlink storage & jalankan seeder admin**

    ```bash
    php artisan storage:link
    php artisan db:seed
    ```

    > Untuk PostgreSQL/Supabase (`search_path => 'laravel'` di `config/database.php`), pastikan schema `laravel` sudah dibuat (`CREATE SCHEMA IF NOT EXISTS laravel;`) sebelum menjalankan migrasi dan seeder.

4. **Jalankan Mailpit** _(di terminal terpisah, untuk testing email verifikasi)_

    ```bash
    mailpit
    ```

5. **Jalankan server pengembangan**

    ```bash
    composer run dev
    ```

    - Aplikasi: `http://localhost:8000`
    - Inbox Mailpit: `http://localhost:8025`
    - Halaman kelola foto hero: `http://localhost:8000/dashboard/hero`

---

## Menjalankan dengan Docker

Pastikan Docker atau Podman (dengan Compose v2) sudah terpasang.

1. **Salin file environment** _(jika belum ada)_

    ```bash
    cp .env.example .env
    ```

2. **Buat `APP_KEY`** _(bisa dijalankan di lokal atau lewat container)_

    ```bash
    php artisan key:generate
    ```

3. **Validasi konfigurasi & jalankan container**

    ```bash
    docker compose config
    docker compose up -d --build
    ```

    - Aplikasi: `http://localhost:8000` (healthcheck: `/up`)
    - Inbox Mailpit: `http://localhost:8025`
    - Volume `app_storage` menyimpan foto hero yang diunggah agar aman saat rebuild.
    - Volume `app_database` di-mount ke `/var/www/html/database/sqlite` agar file migrasi baru dari image tidak tertutup volume lama.

<details>
<summary><strong>Menjalankan profil opsional (Queue Worker & MySQL)</strong></summary>

```bash
# Menambahkan worker queue
docker compose --profile queue up -d --build

# Menambahkan database MySQL 8.4 (sesuaikan DB_CONNECTION & DB_HOST=mysql di .env)
docker compose --profile mysql up -d --build

# Mengaktifkan keduanya sekaligus
docker compose --profile queue --profile mysql up -d --build
```

</details>

<details>
<summary><strong>Build dengan versi single-image (<code>Dockerfile.singleimg</code>)</strong></summary>

```bash
docker build -f Dockerfile.singleimg -t nextcom-umkm:single .
docker run --rm -p 8000:80 --env-file .env nextcom-umkm:single
```

</details>

---

## Deploy ke Vercel

Repositori ini sudah menyertakan [api/index.php](api/index.php), [vercel.json](vercel.json) (`vercel-php@0.9.0` untuk PHP `8.5`), `.vercelignore`, dan `trustProxies(at: '*')` di [bootstrap/app.php](bootstrap/app.php).

1. Import repositori `untrustnova/nextcom-umkm` ke Vercel.
2. Tambahkan **Environment Variables** wajib di **Project Settings → Environment Variables**:
    - `APP_KEY` _(generate lokal dengan `php artisan key:generate --show`)_
    - `APP_URL` _(URL deployment Vercel Anda, mis. `https://nama-proyek.vercel.app`)_
    - `DB_CONNECTION=pgsql`, `DB_URL`, & `DB_SSLMODE=require` _(gunakan PostgreSQL eksternal seperti Supabase/Neon — buat schema `laravel` terlebih dahulu karena `config/database.php` memakai `search_path => 'laravel'`, lalu gunakan Session/Transaction Pooler untuk kompatibilitas IPv4)_
    - `FILESYSTEM_DISK=s3` + kredensial S3/R2 _(agar foto hero yang diunggah bersifat permanen)_
    - `MAIL_*` _(disarankan API HTTPS seperti Resend/Postmark)_
3. Klik **Deploy**.

> [!IMPORTANT]
> Filesystem serverless Vercel bersifat **read-only kecuali `/tmp`**, sehingga SQLite lokal dan upload `public/storage` tidak bertahan antar-invocation. Cache Laravel (`APP_*_CACHE`, `VIEW_COMPILED_PATH`) sudah diarahkan ke `/tmp` dengan `CACHE_STORE=array`, `SESSION_DRIVER=cookie`, dan `LOG_CHANNEL=stderr`.
>
> **Catatan Wayfinder:** Output TypeScript Wayfinder (`resources/js/actions`, `resources/js/routes`, dan `resources/js/wayfinder`) sudah di-commit ke Git, dan `vite.config.ts` otomatis melewati plugin Wayfinder saat `VERCEL=1` sehingga build Vercel tidak membutuhkan binary `php`. Jika Anda menambah atau mengubah route Laravel di lokal, jalankan `php artisan wayfinder:generate --with-form` (atau `npm run build` lokal) lalu commit ulang perubahannya sebelum push.

---

## Konfigurasi Mailer

Preset bawaan di `.env.example` sudah diarahkan ke **Mailpit** untuk pengembangan lokal.

| Kebutuhan                   | `MAIL_MAILER`         | Pengaturan Utama                                                                                                                                 |
| :-------------------------- | :-------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------- |
| **Lokal (default)**         | `smtp`                | `MAIL_SCHEME=null`, `MAIL_HOST=127.0.0.1`, `MAIL_PORT=1025` (UI: `:8025`)                                                                        |
| **Tanpa Mailpit (dev)**     | `log`                 | Email ditulis ke `storage/logs/laravel.log`                                                                                                      |
| **Gmail SMTP (production)** | `smtp`                | `MAIL_SCHEME=smtps`, `MAIL_HOST=smtp.gmail.com`, `MAIL_PORT=465` + **App Password** Google 16 karakter _(lihat blok komentar di `.env.example`)_ |
| **Email API (HTTPS `443`)** | `resend` / `postmark` | Cocok bila jaringan/ISP memblokir port SMTP `465`/`587`                                                                                          |

> [!WARNING]
> **Jangan pernah meng-commit `.env`** atau menaruh App Password/API key di kode sumber. Untuk Gmail SMTP, `MAIL_USERNAME` wajib berupa alamat email Gmail lengkap dan sama dengan `MAIL_FROM_ADDRESS`.

---

## Panduan Kustomisasi Cepat

- **Ganti nama usaha, kontak WhatsApp, layanan, portofolio, FAQ, teks legal, & auth**
  Edit satu file terpusat di `resources/js/data/site-content.ts` (seluruh teks tersedia dalam objek `id` dan `en`).
- **Ganti palet warna brand (light & dark mode)**
  Ubah token OKLCH `--primary`, `--signal`, dan `--ring` pada blok `:root` dan `.dark` di `resources/css/app.css`.
- **Ganti foto hero**
  Masuk ke `/dashboard/hero` setelah login, lalu unggah foto baru (`JPG`, `PNG`, atau `WebP`, maks `4 MB`). Anda juga bisa mengganti file default di `public/images/hero-default.jpg`.
- **Ganti foto Bento Grid Selected Works**
  Timpa file `public/images/work-01.jpg` sampai `work-08.jpg` dan sesuaikan judul/deskripsinya di bagian `work.items` pada `resources/js/data/site-content.ts`.
- **Font lokal tanpa CDN**
  Tipografi memakai `@fontsource-variable/outfit` yang dibundel langsung oleh Vite sehingga build tetap berjalan mulus tanpa koneksi internet eksternal.

---

## Pengujian & Kualitas Kode

| Perintah                                         | Fungsi                                                                           |
| :----------------------------------------------- | :------------------------------------------------------------------------------- |
| `composer ci:check`                              | Menjalankan seluruh cek CI (`npm run check`, `types:check`, Pint, PHPStan, Pest) |
| `npm run check`                                  | Cek format & lint frontend via Vite+ (`vp check`, `denyWarnings: true`)          |
| `npm run check:fix`                              | Memperbaiki format & lint frontend otomatis                                      |
| `npm run types:check`                            | Cek tipe TypeScript (`tsc --noEmit`)                                             |
| `npm run build`                                  | Build produksi Vite + Wayfinder                                                  |
| `vendor/bin/pint`                                | Format kode PHP sesuai standar proyek                                            |
| `vendor/bin/phpstan analyse --memory-limit=512M` | Analisis statis PHPStan/Larastan (Level 7)                                       |
| `php artisan test --compact`                     | Menjalankan seluruh test suite Pest                                              |

---

## CI/CD (GitHub Actions)

- **CI** (`.github/workflows/tests.yml`)
  Berjalan otomatis pada `push` ke branch `main`/`master` dan setiap `pull_request`. Menjalankan lint, typecheck, Pint, PHPStan (`memory_limit=512M`), Pest, validasi `compose.yaml`, dan uji build `Dockerfile`.
- **CD** (`.github/workflows/cd.yml`)
  Berjalan pada `push` ke `main`/`master`, tag rilis `v*`, atau `workflow_dispatch`. Membangun image Docker dan melakukan push ke **GitHub Container Registry (`ghcr.io`)** menggunakan `GITHUB_TOKEN`.

> [!TIP]
> File `.github/workflows/cd.yml` sudah menyediakan template job `deploy` via SSH (dalam komentar). Aktifkan dengan membuka komentar dan menambahkan `SSH_HOST`, `SSH_USER`, `SSH_KEY`, serta `DEPLOY_PATH` di **Settings → Secrets and variables → Actions**.

---

## Dokumentasi Terkait

- [Changelog (`CHANGELOG.md`)](CHANGELOG.md)
- [Kode Etik (`CODE_OF_CONDUCT.md`)](CODE_OF_CONDUCT.md)
- [Kebijakan Keamanan (`SECURITY.md`)](SECURITY.md)

---

## Lisensi

Proyek ini dirilis di bawah lisensi **MIT License**. Anda bebas menggunakan, memodifikasi, dan mendistribusikan starter template ini untuk proyek pribadi maupun komersial UMKM.
