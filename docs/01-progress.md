# 01 · Progress Tracker

Legenda: ⬜ belum · 🔄 jalan · ✅ selesai

## Milestone

| # | Milestone | Status |
|---|---|---|
| M0 | Discovery & Audit (crawl, feature matrix, user flow, data model) | ✅ |
| M1 | Snapshot aset & halaman referensi (`.audit-reference/`) | ✅ |
| M2 | Scaffold monorepo (apps/web Next.js+TS, apps/api Express+TS) | ⬜ |
| M3 | Database: Prisma schema, migration, seed (1:1 model Supabase) | ⬜ |
| M4 | Backend: auth (Google OIDC + JWT cookie), REST/RPC 1:1, RBAC, rate limit, audit log | ⬜ |
| M5 | Frontend: game 1:1 + shim `AES` TypeScript (online features) + admin/ketentuan/privasi | ⬜ |
| M6 | Testing: unit + integrasi API + E2E Playwright, coverage ≥70% modul inti | ⬜ |
| M7 | DevOps: Dockerfile multi-stage, docker-compose, Caddy, CI GitHub Actions | ⬜ |
| M8 | Dokumentasi: arsitektur, ERD, OpenAPI, auth flow, deploy guide, runbook | ⬜ |
| M9 | Verify end-to-end (`docker compose up`, semua flow lulus) + laporan final | ⬜ |

## Log

- **2026-12-22** M0+M1 selesai: audit lengkap (lihat `docs/00-audit.md`), semua halaman & 42 file aset referensi diunduh ke `.audit-reference/`, skema DB diverifikasi via probing REST Supabase publik.
