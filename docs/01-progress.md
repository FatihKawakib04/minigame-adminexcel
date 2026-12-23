# 01 · Progress Tracker

Legenda: ⬜ belum · 🔄 jalan · ✅ selesai

## Milestone

| # | Milestone | Status |
|---|---|---|
| M0 | Discovery & Audit (crawl, feature matrix, user flow, data model) | ✅ |
| M1 | Snapshot aset & halaman referensi (`.audit-reference/`) | ✅ |
| M2 | Scaffold monorepo (apps/web Next.js+TS, apps/api Express+TS) | ✅ |
| M3 | Database: Prisma schema, migration, seed (1:1 model Supabase) | ✅ |
| M4 | Backend: auth (Google OIDC + JWT cookie), REST/RPC 1:1, RBAC, rate limit, audit log | ✅ |
| M5 | Frontend: game 1:1 + shim `AES` TypeScript (online features) + admin/ketentuan/privasi | ✅ |
| M6 | Testing: unit + integrasi API (coverage ≥70%) + smoke HTTP + Playwright E2E | ✅ |
| M7 | DevOps: Dockerfile multi-stage, docker-compose, Caddy, CI GitHub Actions | ✅ |
| M8 | Dokumentasi: arsitektur, ERD, OpenAPI, auth flow, deploy guide, runbook | ✅ |
| M9 | Verify end-to-end (`docker compose up`, semua flow lulus) + laporan final | ✅ |

## Log

- **2026-12-22** M0+M1 selesai: audit lengkap (lihat `docs/00-audit.md`), semua halaman & 42 file aset referensi diunduh ke `.audit-reference/`, skema DB diverifikasi via probing REST Supabase publik.
- **2026-12-22** M2–M8 selesai & di-commit: scaffold monorepo, schema/seed Prisma, API modular (31 test integrasi lolos), game 1:1 + shim `AES` + panel admin, Docker/CI, dokumen arsitektur/ERD/OpenAPI/auth-flow/deploy/runbook.
- **2026-12-22** M9 verifikasi lokal: `npx vitest run` → 31/31 passed; `bash scripts/e2e.sh` → 16/16 smoke OK (API healthz/info/rilis/bab/klaim-cek/traktir, web `/`, `/admin`, `/ketentuan.html`, `/privasi.html`, `/game/online.js`, aset, content-type, tanpa referensi Supabase/domain lama). Build API (tsc) dan web (Next production) hijau; shim 16.4 kb.
- **2026-12-23** Docker runtime now verified: `docker compose up --build` builds web/api/db/caddy, runs `migrate deploy` + seed automatically (6 rilis, 1 redeem code), `/`, `/admin`, `/api/info`, `/api/rilis`, `/api/bab/4`, `/api/klaim/cek/DEMO10`, `/game/online.js` return 200 via Caddy (self-signed TLS). Fixes: web runtime runs `apps/web/server.js` from standalone output; api CMD passes schema and uses ESM seed (`seed.mjs`) so `prisma db seed` works without tsx. API lint + 31/31 integration tests still green.
- **2026-12-23** Prep Vercel/Neon selesai + M6 ditutup:
  - Perbaikan `apps/web/middleware.ts`: di Vercel hanya skip proxy `/api/*` (sebelumnya `RULES` statis ikut ter-skip sehingga `/admin`, `/ketentuan.html`, `/privasi.html` bisa 404); tambah rewrite aset relatif (`/online.js`, `/manifest.json`, `/sw.js`, `/assets/*`) ke `/game/...` karena `index.html`/`admin.html` memuat path relatif.
  - Coverage gate API (`@vitest/coverage-v8`, threshold ≥70%): `npm run test:coverage -w apps/api` → 31/31 lulus, Stmts **92.14%**, Branch **73.24%**, Funcs **87.09%**, Lines **92.14%**.
  - Playwright E2E (`tests/e2e/app.spec.ts`, `scripts/e2e-browser.sh`): `PLAYWRIGHT_CHROME=1 npm run test:e2e:browser` → **6/6 passed (3.9s)** (home + `window.AES` + asset rewrite `/online.js`, `/manifest.json`, `/sw.js`, `/assets/icon-192.png` + cek broken visible `<img>` + `/api/info` + `/api/rilis`, alur UI `#sSplash` → `#bBug` → `#bugIn`, roundtrip `/api/klaim/cek/DEMO10` + `/api/redeem/cek` + `/api/traktir` + `/api/ulasan` + `/api/papan` + `/api/bab/4` + `POST /api/bug`, `/admin` `window.AES`, `/ketentuan.html`, `/privasi.html`, tanpa `pageerror`).
  - Lint non-interaktif: `apps/web/package.json` diubah ke `tsc -p tsconfig.json --noEmit` (sebelumnya `next lint` memunculkan prompt interaktif) → root `npm run lint` exit `0`.
  - Docker Compose: `docker compose up --build -d web` + verifikasi Caddy HTTPS (`https://localhost/...`) → **13/13 HTTP 200** (`/`, `/admin`, `/online.js`, `/assets/icon-192.png`, `/manifest.json`, `/sw.js`, `/ketentuan.html`, `/privasi.html`, `/healthz`, `/api/info`, `/api/rilis`, `/api/bab/4`, `/api/klaim/cek/DEMO10`).
  - Smoke HTTP: `bash scripts/e2e.sh` → **16/16 OK**. CI (`.github/workflows/ci.yml`) diperbarui menjalankan `test:coverage` dan `test:e2e:browser`.
  - Project Vercel terhubung ke `FatihKawakib04/minigame-adminexcel`: `aes-api` (`prj_zyUTJyOIesM6qj4u2jWC0GJKvu4s`, root `apps/api`, express, Node 22.x, domain `api.tih.biz.id`) dan `aes-web` (`prj_8v6GrxRxooIISQ7JqoGEnqP45Fz9`, root `apps/web`, nextjs, Node 22.x, domain `adminexcel.tih.biz.id`). Cloudflare DNS (`adminexcel.tih.biz.id`, `api.tih.biz.id` DNS-only CNAME) menggantikan apex `tih.biz.id`.
  - Neon Postgres `aes-db` (Free, Singapore `sin1`) terhubung ke `aes-api` (`production` + `preview`). Bootstrap build Vercel (`dpl_31HhGCG7gZHVYX91z112RYA4jRrZ`) berhasil menerapkan **5/5 migrasi** (`All migrations have been successfully applied.`) dan **`Seed selesai`** (menggunakan `DATABASE_URL_UNPOOLED` di dalam build, tanpa membuka secret); `buildCommand` langsung dikembalikan ke `null`.
  - Google Cloud OAuth (`kawakib-access`): Web client **`Admin Excel Simulator`** diperbarui ke origin `https://adminexcel.tih.biz.id` (terpisah dari `Kawakib Panel`), `GOOGLE_CLIENT_ID` tersimpan di `aes-api`. Catatan: layar persetujuan OAuth masih membatasi ke test users sampai dipublikasikan.
  - Fix TS2349 Vercel Express build: `apps/api` memakai named import `{ rateLimit }` dan fallback CJS/namespace untuk `helmet`. Deploy produksi `aes-api` (`dpl_3RY3PKrDrnLL7zJse457FmxDH9Bq`) & `aes-web` aktif (`READY`) di `https://adminexcel.tih.biz.id` dan `https://api.tih.biz.id` (apex lama `tih.biz.id` dilepas dari Vercel & Cloudflare DNS); 7/7 endpoint live HTTP 200 termasuk `/api/auth/config` (`gameUrl: "https://adminexcel.tih.biz.id"`).
  - SEO Google & Search Console: tambah `apps/web/public/robots.txt`, `apps/web/public/sitemap.xml`, `<meta name="robots">`, `<link rel="canonical">`, absolute OG/Twitter tags, JSON-LD `VideoGame`/`WebApplication` di `index.html`, dan `metadataBase` + canonical di `apps/web/app/layout.tsx` (menghilangkan warning build Next). Properti GSC `https://adminexcel.tih.biz.id/` **terverifikasi** via TXT Cloudflare DNS; `sitemap.xml` sudah dikirimkan.
  - Sinkronisasi responsif 1:1 `Beranda` & perbaikan 404 runtime: sembunyikan section lama `TERAKHIR DIBUKA`, `HARI INI`, dan 5 baris duplikat `LAINNYA` (termasuk double emoji `Traktir Kopi`) di `apps/web/public/game/index.html` agar 1:1 dengan live `adminexcel.pages.dev` di 390px/768px/1440px; perbaiki prefix `/api` di `apps/web/src/aes-shim.ts` `api()`, arahkan `sb()` inline langsung ke `/api/traktir` & `/api/klaim/cek/`, dan jadikan `muatDaftar()` no-op agar tidak memanggil `bab/daftar.json` 404.
  - Polish lanjutan Level Select & banner: sembunyikan tombol ekstra `Tema`/`Mode`/`Suara` di topbar `#sMap`, tambah label `BOSS Terkunci` (lv 10) / `BOSS FINAL Terkunci` (lv 20), dan perbaiki teks banner rilis lewat waktu dari `"rilis dalam sekarang!"` menjadi `"segera hadir"` / `"Konten sedang disiapkan oleh admin"`. Live endpoint check (`/api/traktir`, `/api/ulasan`, `/api/papan`, `/api/kopi`, `/api/klaim/cek/DEMO10`) semua `200 OK`.
  - OAuth Google `kawakib-access` dipublikasikan ke **`In production`** (`$0`, App name `Kawakib Apps`, Support/Contact `kwkbkartono@gmail.com`, Home/Privacy/Terms mengarah ke `https://adminexcel.tih.biz.id/{,privasi.html,ketentuan.html}`, tanpa logo agar tidak memicu verifikasi manual). Halaman legal (`privasi.html`, `ketentuan.html`) dan footer `index.html` diselaraskan ke persona Kawakib (`kawakib.ai.id`, PostgreSQL/Neon) dengan atribusi tetap ke `@ahmddzul`.

## Catatan verifikasi & batas

- Docker tersedia (Docker Desktop) dan `docker compose up --build` tervalidasi: web/api/db/caddy healthy, seed otomatis, endpoint utama 200 (TLS self-signed di Caddy).
- M6 selesai: coverage gate `@vitest/coverage-v8` ≥70% lulus (Stmts/Lines 92.14%, Funcs 87.09%, Branch 73.24%) dan E2E browser Playwright lulus (5/5).
- Login Google asli tidak diuji end-to-end (butuh kredensial/akun); alur auth di-cover test API dengan `google-auth-library` dimock (token admin/player).
- Panel admin: mekanisme unggah bab & jadwal tes di API untuk bab 97/98 (konten + unlock setelah jadwal). Bab 4–9 tetap `konten = NULL` sampai admin mengunggah `babN.json` — sesuai seed (jadwal sudah lewat, isi belum).
- `/api/traktir` tidak memparsing query `limit/order` game; maksimum 200 baris (sama seperti batas referensi `offline.js`).
- Deployment produksi `aes-api`/`aes-web` belum dijalankan: tinggal `git push origin main`, hubungkan Neon Postgres ke `aes-api` + jalankan `migrate deploy` & `seed` sekali via `DIRECT_URL`, isi `GOOGLE_CLIENT_ID` (+ origin `https://tih.biz.id` di Google Cloud), dan tambah DNS records di Cloudflare.
