# Status Refactor Next.js 15 + React 19 + TypeScript (Strangler)

Referensi rencana: `solusi-refactor-nextjs.md` (pola strangler: game live tetap jalan sampai tiap modul terverifikasi).

## Selesai di fase ini
1. **Pure Formula Engine** (`apps/web/src/lib/formula-engine/index.ts`) + unit test Vitest (`engine.test.ts`, 10/10 lulus). Tanpa DOM & tanpa global state.
2. **Single-Flight Auth Client** (`apps/web/src/lib/auth-client.ts`) + unit test Vitest (`auth-client.test.ts`, 3/3 lulus). Deduplikasi concurrent refresh cookie `aes_rt` untuk mencegah race di React StrictMode.
3. **Legal Pages Next.js App Router** (`apps/web/app/ketentuan/page.tsx`, `apps/web/app/privasi/page.tsx`, `apps/web/app/legal.module.css`) dengan URL legacy `/ketentuan.html` & `/privasi.html` tetap di-rewrite lewat `apps/web/middleware.ts` (OAuth consent & GSC `sitemap.xml` aman).
4. **PWA Manifest & Hardened SW** (`apps/web/app/manifest.ts`, `apps/web/public/game/sw.js` `aes-v62`, `Cache-Control: no-cache, no-store, must-revalidate` di `next.config.ts` & `vercel.json`). Tidak mem-precache HTML/RSC, cache-first `/_next/static/*`, skip `/api/*`.
5. **Shared Game/Admin Types** (`apps/web/src/lib/game-types.ts`).

## Sisa tahap strangler berikutnya
- Pindahkan Bab 1–3 dari `apps/web/public/game/index.html` ke data TS/JSON terstruktur.
- Bangun React Excel Grid + Zustand store (`useFillHandle` hook, memoized cells, commit saat pointerup/Enter/blur).
- Migrasi panel admin (`apps/web/public/game/admin.html`) ke `apps/web/app/admin/page.tsx` memakai `auth-client.ts`.
- Uji CSP nonce di `middleware.ts` dengan mode `Content-Security-Policy-Report-Only` dulu (sambil menyelaraskan header CSP di `vercel.json` agar tidak dobel/konflik).
- Setelah seluruh flow lulus Playwright E2E, hapus `apps/web/public/game/*.html` lama dan perbarui aturan 1:1 vanilla di `AGENTS.md`.
