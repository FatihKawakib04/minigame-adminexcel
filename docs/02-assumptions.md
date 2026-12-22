# 02 · Assumptions & Ambiguities

Keputusan default paling aman untuk tiap ambiguitas referensi.

| # | Ambiguitas | Default yang dipilih | Alasan |
|---|---|---|---|
| A1 | Kolom lengkap `aes_redeem`, `aes_ref`, `aes_stat`, `aes_klaim` tidak terbaca (privat) | Desain skema sendiri yang konsisten dengan perilaku client (`kode`, `hadiah`/`kuota`, `dipakai_oleh`, `ev/bab/lv/n`, `nama/rating/isi`...) | Client hanya memakai RPC; selama kontrak RPC/REST 1:1, internal bebas |
| A2 | Google OAuth client ID asli milik kreator | Deploy memakai `GOOGLE_CLIENT_ID` sendiri via env; kode referensi tidak dipakai | X03 di feature matrix |
| A3 | Project Supabase asli | Tidak disentuh; backendourselves (Postgres + Express) | Scope self-hosted |
| A4 | Email/password & MFA tidak ada di referensi | Out-of-scope (N01–N03); auth = Google OIDC saja + session JWT | Mirror referensi; tambah register/password = fitur baru, bukan replikasi |
| A5 | `admin.html` (43 KB) dibaca sebagai dasbor admin | Dirakit ulang dengan endpoint adminourselves, proteksi role `admin` di API | Proteksi client-only di referensi lemah; kita perkuat server-side |
| A6 | Aset game (webp/png/jpg) | Disalin apa adanya ke `apps/web/public/assets` + kredit kreator dipertahankan | X02: replikasi pribadi/educational; jangan klaim sebagai karya sendiri |
| A7 | "Kopi/donasi" & link eksternal (threads, wa.me, saweria) | Dipertahankan sebagai link konfigurasi env, bukan gateway bayar | Tidak ada payment integration di referensi |
| A8 | Rilis bab bertahap (`aes_rilis`) | Tetap ada di backendourselves; admin bisa jadwalkan rilis via dasbor | F20 must-have |
| A9 | Edge Function `aes-klaim` di project lain | Diimplementasikan ulang sebagai endpoint `POST /api/klaim`ourselves | Perilaku: validasi kode klaim + kuota |
| A10 | `offline.js` (duplikat halaman game) | Tidak direplikasi sebagai route (bukan route produksi) | Dump statis; `index.html` adalah sumber kebenaran |
