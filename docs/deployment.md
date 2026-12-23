# 11 · Panduan deploy & operasi

Target utama: `docker compose up --build` (db + api + web + Caddy) atau jalan manual dengan PostgreSQL 16. Deploy alternatif serverless (Vercel + Neon) di §2b.

## 1. Persiapan

- Docker + Docker Compose v2 (atau Node 20+ dan PostgreSQL 16 untuk mode manual).
- Google Cloud: OAuth client ID tipe **Web**; tambahkan origin JavaScript domain aplikasi (mis. `https://adminexcel.domainkamu.com`) di credential Google. Client ID disimpan di env, bukan di kode.
- Domain (opsional tapi disarankan): Caddy menangani TLS otomatis (ACME) bila `DOMAIN` diset dan port 80/443 terbuka. Untuk `localhost`, Caddy memakai CA internal — kalau browser menolak, trust CA Caddy di mesin klien.

## 2. Deploy dengan Docker Compose

```bash
cp .env.example .env
# isi: DATABASE_URL, JWT_ACCESS_SECRET & JWT_REFRESH_SECRET (minimal 32 char),
# GOOGLE_CLIENT_ID, ADMIN_EMAIL, CORS_ORIGINS, COOKIE_SECURE, PUBLIC_GAME_URL, DOMAIN
docker compose up --build -d
docker compose ps
docker compose logs -f api
```

- `db`: PostgreSQL 16, healthcheck `pg_isready`, volume `pgdata`.
- `api`: build multi-stage (deps → tsc → prisma generate), saat start menjalankan `prisma migrate deploy` lalu `node dist/index.js` di `PORT_API` (3001).
- `web`: Next standalone (`output: 'standalone'`), menyajikan `public/game` (engine vanilla + `online.js` shim) dan rewrite `/`, `/admin`, `/ketentuan.html`, `/privasi.html`.
- `caddy`: reverse proxy `/api/*` dan `/healthz` ke `api:3001`, sisanya ke `web:3000`; header security (HSTS, X-Frame-Options DENY, nosniff, Referrer-Policy, CSP) di Caddyfile. `DOMAIN` wajib untuk nama host; default `localhost`.
- Akses: `https://DOMAIN` (atau `http://localhost` untuk lokal). API langsung: `http://localhost:3001` (hanya jika perlu debugging; di produksi tutup port ini di firewall).

Catatan: `COOKIE_SECURE=true` saat HTTPS (termasuk domain produksi). `CORS_ORIGINS` harus memasukkan origin web (mis. `https://DOMAIN`; untuk lokal `http://localhost:3000`). `PUBLIC_GAME_URL` dipakai untuk link/share (default origin web).

Migrasi & seed:

```bash
docker compose exec api npx prisma migrate deploy
docker compose exec api npx prisma db seed     # hanya awal/ jika DB kosong
```

Seed membuat baris `Info` (id 1), jadwal `Rilis` bab 4–9 (konten masih null), dan kode contoh `DEMO10`. Isi bab diunggah lewat panel `/admin` (tab Rilis → unggah `babN.json`) atau `POST /api/admin/bab`.

## 2b. Deploy Vercel (Next + Express serverless) + Neon

Vercel menjalankan web Next dan API Express sebagai function serverless; database memakai Neon Postgres (pooled). Caddy tidak dipakai. Strategi: dua project Vercel dari repo yang sama, dengan `/api/*` di-proxy ke project API sehingga browser tetap same-origin (cookie `aes_rt` dan CORS aman).

### Arsitektur
- `aes-web` (Root Directory `apps/web`, Next.js): game statis + `online.js` shim. `apps/web/vercel.json` rewrite `/healthz` dan `/api/*` ke `https://api.tih.biz.id` (destination mempertahankan prefix `/api`), plus header HSTS/CSP/nosniff/X-Frame-Options/Referrer-Policy (sama dengan Caddyfile). Middleware web tidak mem-proxy `/api` ke localhost saat `VERCEL=1`.
- `aes-api` (Root Directory `apps/api`, Node/Express): entrypoint `src/index.ts` mengekspor Express app (default export) dan tidak memanggil `listen` saat `VERCEL=1`; `postinstall` menjalankan `prisma generate`. Build Vercel: `prisma generate && npm run build`.
- Neon: pakai URL **pooled** (`-pooler`) untuk `DATABASE_URL` runtime; URL **direct** untuk `migrate deploy`/`db seed` (DDL/advisory lock tidak cocok lewat pooler). Pilih region dekat pengguna (mis. Singapore).

### 1. Database Neon
1. Buat project Neon (`aes`), region dekat user.
2. Salin dua URL: **Pooled** (runtime) dan **Direct** (migrate/seed).
3. Simpan pooled sebagai env `DATABASE_URL` project API. Direct hanya untuk perintah satu kali di bawah, tidak perlu disimpan sebagai env runtime.

### 2. Project API
1. Vercel → Add Project → import repo → Root Directory `apps/api`.
2. Build Command: `prisma generate && npm run build`; Install Command default `npm ci`.
3. Env: `DATABASE_URL` (pooled), `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET` (≥32 karakter), `GOOGLE_CLIENT_ID`, `ADMIN_EMAIL`, `CORS_ORIGINS=https://adminexcel.tih.biz.id`, `COOKIE_SECURE=true`, `NODE_ENV=production`.
4. Deploy sekali, lalu jalankan migrasi/seed dengan URL direct (lihat bawah) — jangan di build agar tidak berjalan lebih dari sekali.

### 3. Project Web
1. Root Directory `apps/web`; framework auto-detect Next.js.
2. `apps/web/vercel.json` sudah mengarah ke `https://api.tih.biz.id`; ganti jika API memakai domain/URL deployment lain.
3. Env runtime tidak wajib (game memakai `/api` relative); `PUBLIC_GAME_URL=https://adminexcel.tih.biz.id` bila link/share perlu domain publik.
4. Tambahkan domain `adminexcel.tih.biz.id` di project web; tambahkan `api.tih.biz.id` di project API, atau pakai URL `*.vercel.app` dan perbarui rewrite di `vercel.json`.

### 4. Migrate & seed (sekali)
Dengan URL direct Neon:
```bash
cd apps/api
DATABASE_URL="<DIRECT_URL>" npx prisma migrate deploy
DATABASE_URL="<DIRECT_URL>" npx prisma db seed
```
Seed membuat baris `Info` (id 1), jadwal `Rilis` bab 4–9 (konten masih null), dan kode contoh `DEMO10`. Isi bab diunggah lewat panel `/admin` (tab Rilis → unggah `babN.json`) atau `POST /api/admin/bab`.

### 5. Verifikasi
```bash
curl -fsS https://adminexcel.tih.biz.id/healthz
curl -fsS https://adminexcel.tih.biz.id/api/info
```
Lalu login Google (origin `https://adminexcel.tih.biz.id` wajib terdaftar di Google Cloud), buka `/admin`, dan uji redeem/klaim/traktir serta bab 4–9.

### Keterbatasan
- Rate limit `express-rate-limit` in-memory per instance serverless, bukan global; untuk batas global gunakan Upstash/Redis (mis. `@upstash/ratelimit`).
- Function serverless: durasi/memory sesuai plan; Prisma cold start bisa menambah latensi permintaan pertama. Pertahankan pooled URL dan `connect_timeout` wajar.
- Vercel Hobby non-komersial; untuk produksi/komersial pakai Pro. Migrasi forward-only (Prisma tidak otomatis downgrade); rollback Vercel cepat, database perlu restore/manual.
- Tidak ada proses persisten; aplikasi ini tidak memakai queue/worker.

## 3. Deploy manual (tanpa Docker)

```bash
# PostgreSQL 16 berjalan, database 'aes' owner 'aes'
createdb -U aes aes        # atau: psql -U postgres -c 'CREATE DATABASE aes'
npm ci
cd apps/api
npx prisma migrate deploy
npx prisma db seed
npm run build && npm start          # :3001
cd ../web
npm run build && npm start          # :3000
```

Untuk dev lokal: `npm run dev -w apps/api` dan `npm run dev -w apps/web`. Middleware web mem-proxy `/api/*` ke `API_URL` (default `http://localhost:3001`), jadi game bisa diakses di `:3000` tanpa Caddy. Cookie `SameSite=Lax` aman karena keduanya di `localhost` (port tidak membedakan cookie); jangan buka web dan API di host berbeda tanpa CORS/cookie yang sesuai.

Environment (ringkas; lihat `.env.example`):

| Variabel | Wajib | Catatan |
|---|---|---|
| `DATABASE_URL` | ya | Postgres URL, schema `public` |
| `JWT_ACCESS_SECRET` / `JWT_REFRESH_SECRET` | ya | ≥32 karakter; ganti keduanya = semua sesi berakhir |
| `GOOGLE_CLIENT_ID` | ya (auth Google) | ID client OAuth Web |
| `ADMIN_EMAIL` | disarankan | email admin (case-insensitive); default kosong = tidak ada admin |
| `CORS_ORIGINS` | ya (prod) | origin web, comma-separated |
| `COOKIE_SECURE` | HTTPS: `true` | cookie refresh hanya over HTTPS |
| `PUBLIC_GAME_URL` | ya (share) | URL publik game |
| `NODE_ENV`, `PORT_API`, `PORT_WEB` | tidak | default development/3001/3000 |
| `DOMAIN` (compose) | untuk Caddy | host TLS; `localhost` = CA internal |

## 4. Backup & restore

```bash
# backup (logical)
docker compose exec db pg_dump -U aes -Fc aes > backup-$(date +%F).dump
# restore (setelah memastikan app/DB dimatikan atau schema ditimpa)
docker compose exec -T db pg_restore -U aes -d aes --clean --if-exists < backup-$(date +%F).dump
```

Untuk volume database mentah: stop stack, lalu `tar` volume `pgdata` (namanya bervariasi; cek `docker compose volume ls`). Uji restore di environment lain sebelum butuh. Backup termasuk `AuditLog`, data pemain, dan kode — simpan di tempat terpisah/enkripsi.

## 5. Operasi harian

- Log: `docker compose logs -f api web caddy`; API memakai pino (kecuali `/healthz`), request di-log method/path/status/durasi (bukan body/credential).
- Health: `curl -fsS https://DOMAIN/healthz` → `{"ok":true,...}`; `curl -fsS https://DOMAIN/api/info`.
- Pembaruan: commit + tag, `docker compose up --build -d` (api menjalankan `migrate deploy` di start). Pastikan backup dulu. Rollback: kembalikan image/tag dan restore backup bila schema berubah (Prisma tidak otomatis downgrade).
- Secret rotation: ganti JWT secrets → semua sesi berakhir (pengguna login lagi); ganti `GOOGLE_CLIENT_ID` → login Google gagal sampai konfigurasi Google di-update; ganti `ADMIN_EMAIL` → otoritas admin berubah (email lama kehilangan admin flag setelah login berikutnya).
- Skala: api dan web stateless (web menyajikan statis + middleware rewrite `/api` bila diakses langsung), database satu sumber utama. Banyak instans api aman; refresh token di DB sehingga rotasi konsisten. Untuk throughput tinggi, tambah load balancer di depan Caddy dan pastikan `X-Forwarded-For` benar (rate limit per IP).
- Monitoring yang disarankan: uptime `/healthz`, lag migrasi, ukuran `AuditLog`/`Stat`, kode redeem habis, bab 4–9 tanpa konten (`konten IS NULL`), backup sukses.

## 6. Troubleshooting cepat

| Gejala | Kemungkinan penyebab / langkah |
|---|---|
| Login Google "belum dikonfigurasi" | `GOOGLE_CLIENT_ID` kosong di api; cek env/container, restart api |
| Login gagal 401/400 | client ID tidak cocok, origin/domain belum didaftarkan, atau token expired; cek log api |
| Cookie login tidak terkirim | `COOKIE_SECURE` true di HTTP, origin lintas site, atau path cookie; pastikan HTTPS dan `CORS_ORIGINS` cocok |
| Admin panel 403 | email login bukan `ADMIN_EMAIL` dan `isAdmin` false; login ulang setelah mengubah `ADMIN_EMAIL` |
| Bab tetap terkunci | `rilis_at`/`awal_jam` (WIB) belum tiba, `terkunci=true`, atau `konten` masih null (admin belum unggah) |
| `502`/web tidak buka | api/web down: `docker compose ps`, `logs`; Caddy menunggu dependency/health |
| Migrate gagal | koneksi DB, migrasi berjalan, atau state DB tidak konsisten; backup dulu, jalankan manual `prisma migrate deploy` |
| 429 | rate limit auth/tulisan; tunggu jendela 15 menit/1 menit; cek IP proxy/`X-Forwarded-For` |
| Aset 404 di game | build web belum memuat `public/game` baru; rebuild web/shim (`npm run build -w apps/web`) |

## 7. Catatan keterbatasan

- Auth Google-only (ID token); MFA/email/password/reset out of scope (A4).
- Bab 4–9 seed hanya jadwal tanpa konten; isi diunggah admin. `offline.js` referensi bukan route produksi.
- Kunci Supabase/Google asli referensi tidak dipakai; semua call online lewat API self-hosted.
- Deploy Vercel/Neon: rate limit in-memory per instance (bukan global), cold start Prisma, batas duration/memory sesuai plan, dan Hobby non-komersial; lihat §2b.