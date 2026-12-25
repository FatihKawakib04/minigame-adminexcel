# Admin Excel Simulator (self-hosted)

Rebuild produksi dari game statis "Admin Excel Simulator" (vanilla JS + Supabase) menjadi
aplikasi full-stack: Next.js (frontend + engine game asli) + API modular Express/Prisma/Postgres,
auth Google OIDC + JWT/refresh rotation, RBAC admin,
dan panel admin untuk semua fitur (rilis bab, kode redeem, klaim, traktiran, analisis level,
pemain, ajak teman, moderasi ulasan/bug, pengumuman).

Game asli (index.html + engine vanilla di `public/game/`) dijalankan 1:1; hanya lapisan
online-nya yang dipasang ulang ke REST API kita (`apps/web/src/aes-shim.ts` → `online.js`).

## Memulai cepat

```bash
# 1. Salin env dan isi secret (minimal 32 karakter per secret)
cp .env.example .env
# 2. Jalankan seluruh stack (Postgres, API, Web, Caddy dengan HTTPS)
docker compose up --build
# Web: http://localhost (Caddy) — API: http://localhost:3001
```

> Deploy serverless alternatif: Vercel (web Next + API Express) + Neon Postgres — langkah, env, dan keterbatasan di `docs/deployment.md` §2b.

Tanpa Docker (perlu PostgreSQL 16 yang berjalan di localhost:5432, database `aes`):

```bash
createdb aes  # atau: psql -U postgres -c 'CREATE DATABASE aes'
npm ci
cd apps/api && npx prisma migrate deploy && npx prisma db seed
npm run dev -w apps/api      # http://localhost:3001
npm run dev -w apps/web      # http://localhost:3000
```

Akun admin: login dengan Google memakai email yang ada di `ADMIN_EMAIL` (diatur di `.env`).
Panel: `/admin` (di root web, direkriKe ke `public/game/admin.html`).

## Variabel lingkungan (`.env.example`)

| Variabel | Fungsi |
|---|---|
| `POSTGRES_USER` / `POSTGRES_PASSWORD` / `POSTGRES_DB` | kredensial & nama database PostgreSQL untuk Docker Compose |
| `DATABASE_URL` | Postgres untuk API |
| `JWT_ACCESS_SECRET` / `JWT_REFRESH_SECRET` | minimal 32 karakter; refresh di httpOnly cookie `aes_rt` |
| `GOOGLE_CLIENT_ID` | OAuth Google (server-side verifikasi ID token) |
| `ADMIN_EMAIL` | email yang otomatis jadi admin |
| `CORS_ORIGINS` | origin web yang diizinkan (comma-separated) |
| `COOKIE_SECURE` | `true` saat HTTPS (production di Caddy) |
| `PUBLIC_GAME_URL` | domain game untuk referal/share |

## Struktur proyek

```
apps/web/     Next.js 15 + React 19: shell, middleware rewrite (/ → /game/...), shim AES → REST
apps/api/     Express + TS + Prisma + Postgres: auth, game REST, admin modul, audit log
apps/api/prisma/ schema + migrations + seed
public/game/  engine game vanilla asli (index.html, admin.html, assets) — tidak diubah
docs/         audit, arsitektur, ERD, OpenAPI, alur auth, deployment, runbook
```

## Tes & build

```bash
npm run lint -w apps/api && npm run lint -w apps/web   # tsc --noEmit
npm run build -w apps/web                              # build shim + Next
cd apps/api && npm run test:coverage                   # vitest + coverage gate >=70% (butuh Postgres)
npm run test:e2e:browser                               # Playwright E2E browser → API → DB (butuh Postgres)
bash scripts/e2e.sh                                    # smoke HTTP (butuh Postgres)
```

CI (`.github/workflows/ci.yml`) menjalankan migrate, lint, build, coverage gate API, dan Playwright E2E di setiap push/PR.

## Dokumentasi

- [docs/00-audit.md](docs/00-audit.md) — audit referensi & asumsi
- [docs/architecture.md](docs/architecture.md) — arsitektur & alur data
- [docs/erd.md](docs/erd.md) — skema database
- [docs/openapi.yaml](docs/openapi.yaml) — kontrak API
- [docs/auth-flow.md](docs/auth-flow.md) — auth/OIDC/RBAC/MFA
- [docs/deployment.md](docs/deployment.md) — deploy & operasi
- [docs/runbook.md](docs/runbook.md) — panduan insiden

Catatan: game asli adalah karya pihak lain; repo ini adalah rebuild edukatif/portofolio
dengan engine dan aset yang dipertahankan, tanpa kunci API Supabase/Google asli.
Proyek ini tidak mengaudit atau mengambil data dari layanan publik.