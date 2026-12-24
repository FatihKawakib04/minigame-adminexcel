# Status Refactor Next.js 15 + React 19 + TypeScript

Refactor penuh dari arsitektur HTML vanilla ke **Next.js 15 + React 19 + TypeScript App Router** telah selesai.

## Ringkasan Pencapaian
1. **Pure Formula Engine** (`apps/web/src/lib/formula-engine/index.ts`) — nol DOM, nol global mutable state (`engine.test.ts`, 10/10 lulus).
2. **Single-Flight Auth Client** (`apps/web/src/lib/auth-client.ts`) — anti race StrictMode untuk rotasi cookie `aes_rt` (`auth-client.test.ts`, 3/3 lulus).
3. **Ekstraksi Konten Bab 1–3** (`apps/web/src/data/chapters/`) — 60 level + 5 karakter tervalidasi (`chapters.test.ts`, 3/3 lulus).
4. **Audio, Ranks, Badges, Desk Shop & Themes** (`apps/web/src/lib/audio.ts`, `apps/web/src/data/game-extras.ts`) — WebAudio synth 6 efek suara, 4 jabatan, 12 lencana, 13 item meja (5 dasar + 8 varian warna `MJ_F`), helper koordinat `clampDeskPos`/`getNextDeskSpot`, 4 tema (`game-extras.test.ts`, 3/3 lulus).
5. **Core Game UI, Interactive Desk Canvas & Cutscene Engine** (`apps/web/src/components/ExcelGame.tsx`, `ExcelGrid.tsx`, `DeskCanvas.tsx`, `CutscenePlayer.tsx`, `GameModals.tsx`, `game.module.css`) — spreadsheet interaktif, formula bar, chips, undo (`Ctrl+Z`), arrow-key navigation, kanvas drag-and-drop Pointer Events (`setPointerCapture`, boundary clamp, y-sort z-index, flip, rapikan, persistensi `localStorage` + sync `/api/profile`), cutscene player lengkap (typing indicator, portrait karakter, branching choice, scare flash, shake animasi, skip/keyboard, `prefers-reduced-motion`), bonus harian Oyen (+10 koin), lencana, papan peringkat (`/api/papan`), ulasan (`/api/ulasan`), redeem (`/api/redeem`), suara, tema, lapor bug (`/api/bug`).
6. **Admin Dashboard App Router** (`apps/web/app/admin/page.tsx`, `AdminDashboard.tsx`) — 11 tab JSX aman tanpa `innerHTML`, RBAC gate, `noindex`.
7. **Legal Pages App Router** (`apps/web/app/ketentuan/page.tsx`, `apps/web/app/privasi/page.tsx`) — rewrite kompatibilitas `/ketentuan.html` & `/privasi.html`.
8. **Enforcing Nonce-based CSP** — header `Content-Security-Policy` enforcing per-request di `apps/web/middleware.ts` (`force-dynamic` di `app/layout.tsx`, `nonce` pada JSON-LD `app/page.tsx`, CSP statis duplikat di `vercel.json` dihapus).
9. **Legacy Cleanup & Docs** — 0 file `.html` tersisa di repo; `AGENTS.md` diperbarui sesuai arsitektur Next.js App Router.

## Update: pemulihan engine asli
UI game React (`ExcelGame` dkk) dihapus karena jauh dari referensi 1:1. `/` kembali menyajikan engine asli (dipulihkan dari commit `d6ffc66^`), kini dipecah menjadi `public/game/game.css`, `boot.js`, `game.js`, `tail.js` dan markup di `src/game/markup.ts` yang disajikan `app/route.ts` dengan CSP nonce; tidak ada file `.html` di repo. Admin dan legal tetap App Router.
