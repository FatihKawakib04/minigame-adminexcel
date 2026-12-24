# AGENTS.md — Repository Rules & AI Coding Agent Behavior

Single source of truth for any AI coding agent working in `minigame-adminexcel` (Admin Excel Simulator, self-hosted).

## 1. Project & Production Topology

- **Monorepo** (`npm` workspaces, Node `>=20`, Vercel `22.x`):
  - `apps/web/`: Next.js 15 + React 19 + TypeScript App Router (`app/page.tsx`, `app/admin/page.tsx`, `app/ketentuan/page.tsx`, `app/privasi/page.tsx`, `app/manifest.ts`), modular game engine (`src/lib/formula-engine/`), single-flight auth client (`src/lib/auth-client.ts`), WebAudio (`src/lib/audio.ts`), extracted chapters (`src/data/chapters/bab1-3.json`), game extras (`src/data/game-extras.ts`), and React UI (`src/components/`). The player game at `/` is the original engine split into `public/game/game.css`, `boot.js`, `game.js`, `tail.js` (+ `online.js` shim built from `src/aes-shim.ts`, `sw.js`, `assets/`). Its markup lives in `src/game/markup.ts` and `app/route.ts` serves the document with nonce'd script tags; there are no `.html` files in the repo and the engine must not be re-implemented in React (a rewrite drifted far from the 1:1 reference). Only `/admin`, `/ketentuan`, `/privasi` are React.
  - `apps/api/`: Express + TypeScript + Prisma 6 + PostgreSQL 16 (`src/app.ts` default export for Vercel serverless, `src/index.ts` conditional `listen` outside `VERCEL=1` / `test`).
  - Infra: `Dockerfile`s, `docker-compose.yml`, `Caddyfile`, `.github/workflows/ci.yml`, `scripts/e2e.sh`, `scripts/e2e-browser.sh`, `docs/`.
- **Production**:
  - Web: Vercel project `aes-web` (root `apps/web`) → `https://adminexcel.tih.biz.id` (rewrites `/api/*` and `/healthz` to `https://api.tih.biz.id` via `apps/web/vercel.json`).
  - API: Vercel project `aes-api` (root `apps/api`) → `https://api.tih.biz.id`.
  - DB: Neon Postgres `aes-db` (`sin1` Singapore, Free tier).
  - DNS: Cloudflare zone `tih.biz.id` (DNS-only CNAMEs for `adminexcel.tih.biz.id` and `api.tih.biz.id`, plus TXT `google-site-verification` on `adminexcel.tih.biz.id`).
  - Auth: Google Cloud project `kawakib-access`, Branding `Kawakib Apps` (`In production`, External, \$0, no app logo to avoid manual verification), Web OAuth 2.0 Client ID `Admin Excel Simulator` (origin `https://adminexcel.tih.biz.id`). Keep separate from `Kawakib Panel`.
- **Local DB**: PostgreSQL 16 (`postgresql://aes:aes@localhost:5432/aes?schema=public`; Docker internal: `postgresql://aes:aes@db:5432/aes?schema=public`).

## 2. Core Behavior & Engineering Discipline (Ponytail / Senior Dev)

- **Workflow**: `plan → execute → verify → document`. Read the task, touched files, callers, tests, and config before editing.
- **Smallest complete change**: solve the whole problem with the least new code. Reuse existing helpers/patterns/dependencies; never add unrequested features, abstractions, wrappers, options, or dependencies. Deletion beats addition.
- **Root-cause fixes**: for bugs, grep every caller first and fix once in shared code. Preserve validation and error handling when moving/merging code.
- **Comments**: only short one-line "why" comments in English; code and identifiers in English. Leave a `shortcut: <limit>, <when to upgrade>` comment for intentional shortcuts.
- **Evidence first**: never claim done, fixed, or error-free without concrete verification output (command, exit code, HTTP status, test/coverage numbers, or live checks).
- **Communication**: concise, direct **Indonesian** reports with short bullets and clickable `file://` links. Always end replies with 1–2 lines stating what was skipped/not checked and any remaining risks.
- **Testing discipline**: non-trivial logic leaves a focused test or check. Avoid modifying unrelated code or cosmetic cleanup outside task scope.

## 3. Scope, Security & Approval Guardrails

- **Auth scope (A4 only)**: Google OIDC ID token verification + JWT access (15m) + refresh rotation (`aes_rt` httpOnly cookie) + RBAC (`ADMIN_EMAIL`) + rate limiting + audit log. Email/password, registration, password reset, email verification, MFA, GitHub OAuth, and PKCE are out of scope unless explicitly requested.
- **Architecture invariant**: keep `apps/web/src/lib/formula-engine/` pure TypeScript (zero DOM/global mutable state) and keep `apps/web/src/lib/auth-client.ts` refresh single-flight. Never reintroduce old Supabase keys/URLs or `adminexcel.pages.dev` references. `public/game/offline.js` is reference-only and must not be routed or indexed.
- **Branding & identity invariant**: owner/operator is **Kawakib** (`https://kawakib.ai.id/`), `ADMIN_EMAIL=kwkbkartono@gmail.com`, Threads `https://www.threads.com/@kwakibk`, Saweria `https://saweria.co/kwakibk`. Never reintroduce `adzoel@gmail.com`, `@ahmddzul`, `saweria.co/ahmddzul`, old Supabase keys/URLs, or `adminexcel.pages.dev` references; keep the 6 upstream `FREEkitiw` `pages.dev` `Game Lain` links hidden.
- **Secrets & security**:
  - Never commit `.env` or print, log, copy, or paste secrets (`JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`, `DATABASE_URL`, `DATABASE_URL_UNPOOLED`, Google OAuth Client Secret, tokens, passwords).
  - Never weaken auth, RBAC, input validation (Zod), `loginLimiter`, CORS, CSP, HSTS, or `X-Frame-Options: DENY`.
  - Never bypass access controls, permission checks, CAPTCHAs, or anti-bot gates. Stop and report when blocked.
- **Explicit approval required before**:
  - Creating or modifying OAuth credentials/consent settings or external accounts.
  - Permanent data deletion or destructive database operations.
  - Billing, plan upgrades, or paid services/contracts.
  - Mutating production databases, env vars, or live deployments beyond routine read-only checks.

## 4. Git Operations (Local Commit Only)

- **NEVER run `git push`** (and never request unsandboxed execution to push); only the user pushes to remote repositories.
- When committing: inspect `git status` and `git diff`, stage only relevant non-secret files, and use Conventional Commits (e.g., `feat(...)`, `fix(...)`, `docs:...`, `chore(...)`).
- Always report commit hash, branch, concise file summary, and the exact `git push origin main` command for the user to run.

## 5. Verification Commands & Known Gotchas

Run DB-backed suites sequentially (never in parallel — `apps/api/tests/api.test.ts` truncates tables in `beforeEach`):

```bash
npm run lint                                    # tsc --noEmit in apps/api and apps/web (non-interactive)
npm run build -w apps/api                       # tsc compile apps/api
npm run build -w apps/web                       # esbuild aes-shim.ts + next build
npm run test:coverage -w apps/api               # Vitest V8 coverage gate (>=70% all 4 metrics)
PLAYWRIGHT_CHROME=1 npm run test:e2e:browser    # Playwright E2E (macOS local Chrome; CI uses bundled Chromium)
bash scripts/e2e.sh                             # HTTP smoke checks (16/16, API :3101 + web :3100)
docker compose up --build -d                    # Full stack + Caddy HTTPS (self-signed on localhost)
```

### Critical Repo-Specific Pitfalls

- **Non-interactive web lint**: `apps/web/package.json` `"lint"` must stay `tsc -p tsconfig.json --noEmit` (not `next lint`, which prompts interactively without an ESLint config).
- **API rate limit in tests**: `loginLimiter` allows 20 `POST /api/auth/google` requests per 15 minutes. Reuse an existing admin session/token in `apps/api/tests/api.test.ts` rather than adding extra `login()` calls or weakening `loginLimiter`.
- **Playwright onboarding overlay**: on `/` first load, `#sSplash` and `#sIntro` intercept clicks. For returning-player UI checks, seed `localStorage.setItem('lembur_bab1_v2', JSON.stringify({ intro: true, baru: true }))` and dismiss `#sSplash`. Ignore unauthenticated boot `400`/`401` on `POST /api/auth/refresh` (no `aes_rt` cookie).
- **Next.js `apps/web/middleware.ts`**:
  - On Vercel (`VERCEL` / `VERCEL_URL`), skip **only** the `/api/*` proxy rewrite (Vercel handles `/api/*` via `apps/web/vercel.json`); static `RULES` and nonce CSP must still run.
  - Enforcing `Content-Security-Policy` is generated per request in `middleware.ts` (and passed via request header `x-nonce` / `Content-Security-Policy` with `force-dynamic` in `app/layout.tsx`). Do not re-add a conflicting static CSP header in `vercel.json`.
  - Keep backward-compatible rewrites (`/admin.html` → `/admin`, `/ketentuan.html` → `/ketentuan`, `/privasi.html` → `/privasi`, `/online.js`, `/manifest.json`, `/sw.js`, `/assets/:path*`).
- **Vercel Express TypeScript (`TS2349`)**: keep named import `import { rateLimit } from 'express-rate-limit'` (`app.ts`, `routes/auth.ts`, `routes/game.ts`) and the CJS/ESM callable fallback for `helmet` in `apps/api/src/app.ts`.
- **Prisma + Neon Postgres**:
  - Runtime uses pooled `DATABASE_URL`; one-time `prisma migrate deploy` and `prisma db seed` (`prisma/seed.mjs` ESM) use direct `DATABASE_URL_UNPOOLED`.
  - Keep `buildCommand` on `aes-api` unset (`null`) in Vercel — do not leave migrations in recurring builds because Preview shares the production database.
  - Seeded chapters 4–9 intentionally have `konten = NULL` until an admin uploads `babN.json` via `/admin`.
- **SEO & Google Search Console**: preserve `apps/web/public/robots.txt`, `apps/web/public/sitemap.xml`, `<link rel="canonical">`, `metadataBase` in `apps/web/app/layout.tsx`, JSON-LD `VideoGame` with `nonce` in `apps/web/app/page.tsx`, and the Cloudflare `TXT google-site-verification` record on `adminexcel.tih.biz.id`. Keep `/admin` marked `noindex` and disallowed in `robots.txt`.
- **Rate limit limitation**: `express-rate-limit` is currently in-memory per serverless instance (not globally shared across Vercel instances; Upstash Redis is optional/deferred).
- **Responsive 1:1 & CSS hiding**: keep legacy `Beranda` sections (`#sTitle .hb-akhir`, `.hb-hari`, duplicated `.hb-lain` rows), `#sTitle .hrail [data-a="gameLain"]`, and extra `#sMap .top` buttons hidden via CSS (`display:none`) rather than deleting DOM nodes, so vanilla JS handlers (`renderTitle()`, `misiUI()`, `mejaUI()`, `oyenHome()`) never hit null errors.
- **No `/rest/v1/` or unprefixed API calls**: `api(path, opts)` in `apps/web/src/aes-shim.ts` must always prefix relative paths with `/api`, `sb()` in `public/game/game.js` must route straight to `/api/traktir` and `/api/klaim/cek/`, and `muatDaftar()` must stay a no-op (chapters come from `/api/bab/:bab`, not `bab/daftar.json`).
- **OAuth consent status**: `kawakib-access` is now `In production` (`Kawakib Apps`, Home/Privacy/Terms on `https://adminexcel.tih.biz.id/`). Leave the App logo empty so Google does not trigger manual verification for basic email/profile scopes.

### macOS Local Shell Gotchas

- Never use `path` or `status` as variable names in `zsh` loops (they are bound to `$PATH` and read-only `$?`).
- BSD `git grep -E` does not support `\b` word boundaries; use explicit character classes instead.
- `git log --all --reverse -n 1` applies `-n 1` before reversing; pipe `git log --all --reverse | head -n 1`.
- Avoid bare `python3` if blocked by pyenv shim in sandbox; use `/usr/bin/python3` (Python 3.9: no backslashes inside f-string `{...}`) or Node/Bash/`jq`/`awk`.
- If `bun` is needed, prefix with `export PATH="/Users/kawakib/.bun/bin:$PATH"`.
- In the terminal sandbox, `curl` to `127.0.0.1`/`localhost` is blocked by the sandbox proxy; use `docker compose exec -T caddy wget ...` or isolate only the loopback probe.
- Never run `ps` if restricted; inspect ports with `lsof -nP -i :<port>` and ask user confirmation before stopping non-leftover apps (e.g., Chrome or IDE).
