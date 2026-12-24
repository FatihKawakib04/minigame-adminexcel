# Status Refactor Next.js 15 + React 19 + TypeScript (Strangler)

Referensi rencana: `solusi-refactor-nextjs.md` (pola strangler: migrasi inkremental sampai seluruh halaman statis lama dihapus).

## Semua tahap selesai
1. **Pure Formula Engine** (`apps/web/src/lib/formula-engine/index.ts`) + unit test Vitest (`engine.test.ts`, 10/10 lulus).
2. **Single-Flight Auth Client** (`apps/web/src/lib/auth-client.ts`) + unit test Vitest (`auth-client.test.ts`, 3/3 lulus).
3. **Ekstraksi Konten Bab 1–3** (`apps/web/src/data/chapters/bab1.json`, `bab2.json`, `bab3.json`, `cast.json`, `index.ts`) — 60 level + 5 karakter tervalidasi (`chapters.test.ts`, 3/3 lulus).
4. **Core Game UI Next.js React** (`apps/web/app/page.tsx`, `apps/web/src/components/ExcelGame.tsx`, `ExcelGrid.tsx`, `GameClientLoader.tsx`, `game.module.css`) terintegrasi dengan `formula-engine`, `auth-client`, JSON Bab 1–3, `/api/info`, `/api/rilis`, `/api/bug`, dan SEO JSON-LD.
5. **Admin Dashboard Next.js App Router** (`apps/web/app/admin/page.tsx`, `apps/web/src/components/AdminDashboard.tsx`, `admin.module.css`) dengan 11 tab, RBAC gate via `auth-client.ts`, dan metadata `noindex`.
6. **Legal Pages Next.js App Router** (`apps/web/app/ketentuan/page.tsx`, `apps/web/app/privasi/page.tsx`, `apps/web/app/legal.module.css`) dengan rewrite URL lama `/ketentuan.html` & `/privasi.html` di `middleware.ts`.
7. **PWA Manifest & Hardened SW** (`apps/web/app/manifest.ts`, `apps/web/public/game/sw.js` `aes-v62`, `Cache-Control: no-cache, no-store, must-revalidate`).
8. **Nonce CSP Report-Only** di `apps/web/middleware.ts` untuk seluruh route App Router tanpa konflik dengan header CSP statis `vercel.json`.
9. **Legacy Cleanup**: 4 file `apps/web/public/game/{index,admin,ketentuan,privasi}.html` dihapus (0 file `.html` tersisa di repo).

## Tindak lanjut opsional
- Promosikan `Content-Security-Policy-Report-Only` menjadi enforcing setelah memantau log CSP di production.
- Tambahkan drag fill-handle pointer gesture & virtualisasi jika grid diperbesar di masa depan.
- Sesuaikan aturan `AGENTS.md` (yang semula mengunci gameplay vanilla 1:1 di `public/game/index.html`) agar mencerminkan arsitektur Next.js React saat ini.
