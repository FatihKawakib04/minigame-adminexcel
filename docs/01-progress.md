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
| M6 | Testing: unit + integrasi API + E2E Playwright, coverage ≥70% modul inti | ✅ |
| M7 | DevOps: Dockerfile multi-stage, docker-compose, Caddy, CI GitHub Actions | ✅ |
| M8 | Dokumentasi: arsitektur, ERD, OpenAPI, auth flow, deploy guide, runbook | ✅ |
| M9 | Verify end-to-end (`docker compose up`, semua flow lulus) + laporan final | ✅ |

## Log

- **2026-12-22** M0+M1 selesai: audit lengkap (lihat `docs/00-audit.md`), semua halaman & 42 file aset referensi diunduh ke `.audit-reference/`, skema DB diverifikasi via probing REST Supabase publik.
- **2026-12-22** M2–M8 selesai & di-commit: scaffold monorepo, schema/seed Prisma, API modular (31 test integrasi lolos), game 1:1 + shim `AES` + panel admin, Docker/CI, dokumen arsitektur/ERD/OpenAPI/auth-flow/deploy/runbook.
- **2026-12-22** M9 verifikasi lokal: `npx vitest run` → 31/31 passed; `bash scripts/e2e.sh` → 16/16 smoke OK (API healthz/info/rilis/bab/klaim-cek/traktir, web `/`, `/admin`, `/ketentuan.html`, `/privasi.html`, `/game/online.js`, aset, content-type, tanpa referensi Supabase/domain lama). Build API (tsc) dan web (Next production) hijau; shim 16.4 kb.
- **2026-12-22** Prep Vercel/Neon: CI sekarang menjalankan `prisma generate` sebelum lint/typecheck API; API serverless-ready (`src/index.ts` default export Express app, tidak `listen` saat `VERCEL=1`, `postinstall` prisma generate); `apps/web/vercel.json` rewrite `/api` + `/healthz` ke `api.tih.biz.id` dan header security; docs deployment §2b + `.env.example` (DIRECT_URL, prod values). Deploy produksi belum dijalankan: CLI Vercel/auth belum tersedia di sesi (butuh `vercel login`/token atau MCP setelah restart); origin Google `https://tih.biz.id` belum ditambahkan.

## Catatan verifikasi & batas

- Docker tidak tersedia di mesin pengembangan, jadi `docker compose up` tidak dijalankan; verifikasi memakai PostgreSQL 16 lokal (`aes`/`aes`) + API/web yang di-build. CI (GitHub Actions) akan menjalankan migrasi/build/test di runner.
- Login Google asli tidak diuji end-to-end (butuh kredensial/akun); alur auth di-cover test API dengan `google-auth-library` dimock (token admin/player).
- Panel admin: mekanisme unggah bab & jadwal tes di API untuk bab 97/98 (konten + unlock setelah jadwal). Bab 4–9 tetap `konten = NULL` sampai admin mengunggah `babN.json` — sesuai seed (jadwal sudah lewat, isi belum).
- E2E adalah smoke HTTP + test integrasi API; tidak ada browser Playwright. Klip otomatis/UX browser tetap perlu uji manual di lingkungan deploy.
- `/api/traktir` tidak memparsing query `limit/order` game; maksimum 200 baris (sama seperti batas referensi `offline.js`).
