# 08 · Arsitektur sistem

Rebuild self-hosted **Admin Excel Simulator** dari aplikasi statis referensi (vanilla JS + Supabase) menjadi aplikasi full-stack yang bisa di-deploy sendiri.

```
                    ┌──────────────────────────────────────────────┐
   browser ──HTTPS──▶│ Caddy (:443 / :80 → redirect)                │
                    │  • header security (HSTS, CSP, X-Frame…)      │
                    │  • reverse proxy → web (:3000) dan api (:3001)│
                    └───────────────┬──────────────────────────────┘
                                    │
              ┌─────────────────────┴──────────────────────┐
              ▼                                            ▼
   ┌─────────────────────┐                    ┌─────────────────────────────┐
   │ Next.js 15 (web)    │                    │ Express 4 + TS (api)        │
   │ - shell React/Next  │                    │ - modul: auth/game/admin    │
   │ - rewrites statis   │                    │ - service + Prisma + Zod    │
   │ - /game/* vanilla   │                    │ - JWT, OAuth server-side    │
   │   (engine asli)     │                    │ - Postgres via Prisma       │
   └─────────┬───────────┘                    └──────────────┬──────────────┘
             │ public/game/*                                │ SQL
             ▼                                             ▼
      browser menjalankan engine vanilla          ┌──────────────────┐
      (index.html + online.js shim)               │ PostgreSQL 16    │
                                                 │ 15 tabel + audit │
                                                 └──────────────────┘
```

## Keputusan arsitektur

1. **Engine game asli dipertahankan 1:1.** `apps/web/public/game/index.html`, `admin.html`, `ketentuan.html`, `privasi.html`, aset, `sw.js`, `manifest.json` adalah file referensi yang tidak diubah. Semua fitur online (simpan profil, redeem, stat, ulasan, referral, rilis bab, traktiran) dipanggil lewat `window.AES`.
2. **Shim online di-rebuild asli.** `apps/web/src/aes-shim.ts` memetakan API `window.AES` ke REST kita dan dibundle esbuild jadi `public/game/online.js` (IIFE, ~16 KB). Game tidak perlu tahu backend-nya. Build web menjalankan `build:shim` dulu.
3. **REST 1:1 dengan perilaku RPC referensi.** Setiap fungsi RPC Supabase (`aes_ambil_bab`, `aes_redeem`, `aes_catat`, `aes_admin_*`, dsb.) punya setara endpoint REST di `apps/api/src/routes`. Payload HTTP memakai JSON biasa (Prisma camelCase diatasi converter `s2k` di `admin.html` dan di shim bila perlu); response admin kadang snake_case supaya UI mudah.
4. **Auth = Google OIDC server-side + JWT.** Tidak ada email/password di referensi (A4), jadi login memakai token ID Google yang diverifikasi server (`google-auth-library`, `audience = GOOGLE_CLIENT_ID`). Sesi: access JWT 15 menit (Authorization header) + refresh 30 hari di httpOnly cookie `aes_rt` dengan rotasi & hash SHA-256. Admin: `ADMIN_EMAIL` (default `adzoel@gmail.com`) atau flag `User.isAdmin`.
5. **Modular monolith API.** `routes/` (HTTP + validasi Zod) → `services/` (logika domain) → Prisma/Postgres. Admin memakai helper `requireAdmin`. Rate limit global 300/menit per IP + limiter khusus auth (20/15menit) dan tulisan (30/menit).
6. **Statis di domain yang sama.** Next rewrite (`middleware.ts`) memetakan `/`, `/admin`, `/ketentuan.html`, `/privasi.html` ke file di `public/game/`, sehingga cookie/URL game konsisten dan `/admin` tidak menembus routing app Next.
7. **Reverse proxy menutup celah CSP.** API menonaktifkan CSP inline (game memakai inline script), Caddy memasang header security untuk keduanya. Di production harus HTTPS (Caddy otomatis dengan domain; lokal `tls internal`).

## Alur utama

- **Login:** klik Google → GIS memberi ID token → `POST /api/auth/google` → verifikasi token, upsert `User`, buat refresh token (hash di DB) + cookie, terima access JWT. `/api/auth/me` memakai Bearer atau memutar refresh.
- **Main:** `GET /api/bab/:bab` (opsional `?kode=` akses admin/akses bab) → konten bab; `POST /api/stat` mencatat event dengan upsert harian; `PUT /api/profile` menyimpan save game; `GET/POST /api/papan` leaderboard mingguan; `/api/ulasan`, `/api/klaim`, `/api/traktir`, `/api/kopi`, `/api/ref/*`, `/api/redeem*` seperti referensi.
- **Admin:** `/admin` → login Google dengan email admin → `AES.req('/api/admin/ringkas')` (401/403 → gate) → tab Rilis/Klaim/Traktiran/Level/Pemain/Ajak/Ulasan/Bug/Pengumuman menunggu endpoint `/api/admin/*`. Semua aksi admin dicatat ke `AuditLog`.
- **Rilis bab:** admin membuat/unggah konten (`POST /api/admin/bab`), menjadwalkan (`PUT /api/admin/rilis/:bab { rilis_at }`), membatalkan (`rilis_at: null`), atau mengunci (`POST /api/admin/rilis/:bab/kunci`). Pemain hanya mendapat konten setelah `rilis_at + awal_jam` (WIB) dan tanpa `terkunci`; bab tanpa konten tetap terkunci agar tidak kosong.

## Pertimbangan teknis

- **Monorepo npm workspaces:** `apps/web` (Next 15/React 19/TS/ESBuild/Vitest) dan `apps/api` (Express/TS/Prisma/Zod/Vitest/Supertest). Root `package-lock.json` dipakai Docker/CI.
- **API:** `app.ts` mount `helmet` (CSP ditangani proxy), CORS dari `CORS_ORIGINS`, JSON limit 256 KB, cookie parser, rate limit, logging pino (kecuali `/healthz`), 404 JSON dan error handler di akhir.
- **Web:** Next `output: 'standalone'` untuk Docker; `public/game/` diserve apa adanya; shim dibundle ulang di build. Tidak ada runtime React di halaman game (vanilla).
- **Database:** PostgreSQL 16, schema Prisma, migrasi numerik (`prisma migrate deploy` saat start API di Docker), seed demosis (info, jadwal bab 4–9, kode `DEMO10`). `Stat` unik `[ev,bab,lv,tgl]` supaya batch counter idempotent; `Traktir.traktirId` unik di `Klaim` untuk mencegah klaim ganda; `Referral.pemakaiId` unik untuk referral sekali.
- **Keamanan:** hash password tidak berlaku (tanpa password); refresh token dihash, rotasi, revisi saat logout/hapus akun; cookie httpOnly + SameSite=Lax + Secure di HTTPS; rate limit; validasi Zod di setiap input; error tidak bocorkan stack; audit log untuk aksi admin/redeem/login/hapus akun. CSP/HSTS di Caddy. Kunci asli referensi (Supabase/Google) tidak dipakai.
- **Catatan keterbatasan:** auth Google-only + ID token (bukan authorization code/PKCE, lihat A4); MFA/email verification/reset password out-of-scope karena referensi tidak memakainya. `offline.js` referensi bukan route produksi. Isi bab 4–9 tidak ada di referensi (hanya cliffhanger `PENUTUP` di `offline.js`); admin bisa mengunggah `babN.json` lewat panel, dan seed memberi jadwal contoh.

## Deployment (ringkas)

`docker compose up --build` menjalankan `db` (Postgres 16, healthcheck), `api` (build tsc + prisma generate, `migrate deploy` lalu start), `web` (Next standalone + `public/game`), dan `caddy` (TLS otomatis: localhost pakai CA internal, domain produksi pakai ACME; set `DOMAIN`). Env wajib: `DATABASE_URL`, dua secret JWT ≥32 karakter, `GOOGLE_CLIENT_ID`, `ADMIN_EMAIL`, `CORS_ORIGINS`, `COOKIE_SECURE`, `PUBLIC_GAME_URL`. Lihat `docs/deployment.md` untuk detail, backup, dan operasi.