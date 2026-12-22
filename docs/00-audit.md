# 00 · Audit & Reverse Engineering — Admin Excel Simulator

> Target referensi: <https://adminexcel.pages.dev/> (dibuat oleh @ahmddzul)
> Tanggal audit: 2026-12-22 · Metodenya: fetch HTML/JS lengkap + probing REST/RPC Supabase (publishable key publik) + manifest/SW analysis.
> Bukti mentah tersimpan di `.audit-reference/` (index.html, offline.js, online.js, admin.html, ketentuan.html, privasi.html, sw.js, manifest.json, assets/).

---

## 1. Tech Stack Referensi

| Layer | Teknologi |
|---|---|
| Frontend | Vanilla JS + HTML + CSS **tanpa framework/bundler**, single-page, semua inline di `index.html` (±160 KB) |
| Hosting | Cloudflare Pages (statis), PWA (manifest + service worker `sw.js` versi `aes-v61`, cache-first) |
| Backend | **Supabase** (Postgres + PostgREST + Edge Functions + Auth) |
| Auth | Google Sign-In (Google Identity Services, nonce SHA-256, `signInWithIdToken`) via Supabase Auth |
| State pemain | `localStorage` (save game lokal) + merge cloud saat login |
| Analytics | Antrean event lokal (`aes-stat-antre`) di-flush tiap ±5 menit ke RPC `aes_catat` |
| Font/Aset | Google Fonts (Inter, Special Elite), aset gambar webp/png/jpg statis |

**Supabase project**: `dtuejftlbsirvhtchhjp.supabase.co` (publishable key publik di client), plus satu Edge Function lain di project `yuxjcfjozfixzeosrohj` (`aes-klaim`).

## 2. Halaman & Route

| Route | Fungsi |
|---|---|
| `/` (`index.html`) | Game utama: splash → intro slides → cold open cerita → home "Excel" (menu utama) → peta level → gameplay (chat + spreadsheet) → koleksi/kamus/akun |
| `/offline.js` | Salinan halaman game (dump statis, judul sama) — bukan route produksi nyata |
| `/admin.html` | Dasbor admin (proteksi email `adzoel@gmail.com`) |
| `/ketentuan.html` | Ketentuan layanan (ToS) |
| `/privasi.html` | Kebijakan privasi |
| `/manifest.json`, `/sw.js` | PWA |

Navigation di dalam game **bukan routing URL** (SPA vanilla, show/hide section: `#sSplash`, `#sTitle`, `#sPlay`, `#sMap`, `#sKamus`, `#sMeja`, `#sKoleksi`, dll).

## 3. FEATURE MATRIX

### Must-have (direplikasi)

**Game inti (client-side, murni lokal):**
- F01 Splash animasi spreadsheet + boot-error reporter (auto-lapor ke tabel `aes_bug`)
- F02 Intro slides + cold-open cerita horor komedi (bisa di-skip)
- F03 Home bergaya Excel: menu (Bab 1..N), lanjut-progres, koin, berita/rilis bab
- F04 Peta level per bab, sistem bintang, unlock berurutan, level "Lewati" bagi lulusan Tes HRD
- F05 Gameplay: chat karakter (Pak Darto/Bu HRD/Rangga/Sari/Oyen) + sheet sel yang bisa diisi rumus (parser formula sendiri: aritmetika, referensi sel, SUM/AVERAGE/IF/IFERROR/COUNT/VLOOKUP/IF/COUNTIF/SUMIF/MIN/MAX/ROUND/CONCAT dll), hearts/nyawa, hint/bantuan, mode "intip", lembur (malam/horor)
- F06 Tes HRD (5 soal Excel, lulus ≥4 → buka level-skip Bab 1–3), jalur belajar Training vs Tes
- F07 Kartu karyawan: nama + sapaan (Mas/Mbak) → menentukan jalur romance
- F08 Kamus rumus: kartu sintaks + latihan 3 tingkat (mudah/sedang/sulit), status "dikuasai", reward koin
- F09 Koleksi: lencana (11+), kenangan (foto), Oyen (kucing, elus harian +1 koin)
- F10 Mini-game "meja" (drag-drop item meja, item via filter CSS hue-rotate), tema/hiasan meja
- F11 Mode gelap/terang, responsive (HP portrait-first, overlay "putar HP"), a11y (aria, focus-visible, reduced-motion), PWA installable
- F12 Sound (WebAudio), toast, modal, confetti
- F13 Rapor akhir (rekap bintang/skor)

**Online (perlu backend):**
- F14 Auth Google (ID token → session), logout, hapus akun
- F15 Simpan/ambil progres cloud (upsert profil, merge dua arah `gabung()` per-bab/per-level tertinggi)
- F16 Kode redeem (`aes_cek`, `aes_redeem`)
- F17 Paket klaim (klaim hadiah via Edge Function `aes-klaim`)
- F18 Referral (kode unik per pemain, `aes_ref_sah`, `aes_ref_hitung`, share WA/threads)
- F19 Papan peringkat mingguan (`aes_papan`: nama, bintang, lencana, lembur, minggu) + kirim skor (`aes_papan_kirim`)
- F20 Rilis bab bertahap (`aes_rilis`: bab, judul, waktu rilis, awal jam; gerbang `aes_ambil_bab`/`aes_kunci_bab`)
- F21 Pengumuman + target kopi (`aes_info`: pengumuman, kopi_target, kopi_hadiah)
- F22 Ulasan pemain (`aes_ulasan` + RPC `aes_ulas`, `aes_lapor_ulasan`, moderasi tampil/balasan)
- F23 Dukungan/kopi (`aes_kopi`, `aes_hadiah_buat`) — link traktir di UI
- F24 Laporan bug (form + auto-report boot failure → `aes_bug`)
- F25 StatistikEvent (`aes_catat` batch, `aes_stat`)
- F26 Dasbor admin (admin.html) untuk konten/ulasan/rilis

### Nice-to-have
- N01 MFA, N02 email/password auth, N03 social login selain Google, N04 webhook, N05 i18n (referensi hanya id)

### Out-of-scope (dengan alasan)
- X01 Project Supabase asli & data produksi game asli (bukan milik repo ini; kita bangun backend sendiri)
- X02 Branding/credit @ahmddzul diubah jadi milik kita? **Tidak** — kredit kreator dipertahankan (etika + sesuai referensi)
- X03 Google OAuth client asli (client ID milik kreator; deploy butuh client ID sendiri via env)
- X04 Payment gateway sungguhan untuk "kopi" (link donasi eksternal saja, sama seperti referensi)

## 4. USER FLOW MAP

```
[Boot] → splash(animasi) → [intro slides?] → cold open cerita
   → [pilih jalur: Training | Tes HRD(lulus≥4/5)] → kartu karyawan(nama+sapaan)
   → HOME(beranda) ─┬→ Peta Level → pilih level → GAMEPLAY
                    │      gameplay: baca chat misi → isi sel/rumus → benar: lanjut cerita
                    │                salah: hearts−1 (nyawa), hint/bantuan, lembur malam
                    │                menang: bintang 1–3, koin, unlock level berikutnya
                    │                lulus Tes HRD: tombol "Lewati" di level dasar Bab 1–3
                    ├→ KAMUS → kartu rumus → Latihan 3 soal (mudah→sedang→sulit) → "Dikuasai" +5 koin
                    ├→ KOLEKSI → lencana, kenangan, meja (mini-game drag item), elus Oyen (+1 koin/hari)
                    ├→ AKUN → login Google → sync cloud (merge) → kode redeem → hapus akun → logout
                    ├→ PAPAN → peringkat mingguan (butuh login untuk kirim skor)
                    ├→ DUKUNG → info kopi → link donasi → riwayat klaim
                    └→ ADMIN (khusus email admin) → dasbor: ulasan/rilis/statistik
[Online ops] rilis bab terjadwal → gerbang bab terkunci sampai tanggal → ambil paket bab via RPC
[Offline] semua di atas tetap jalan tanpa internet; antrean stats & save lokal; sync saat online
```

## 5. DATA MODEL (hasil probing Supabase asli)

Tabel terkonfirmasi (via REST publik):

| Tabel/View | Kolom terkonfirmasi | Akses anon |
|---|---|---|
| `aes_info` | id(=1), pengumuman, pengumuman_aktif(bool), kopi_target(int), kopi_hadiah, updated_at | SELECT |
| `aes_rilis` | bab(int PK), judul, rilis_at(timestamptz), awal_jam(int) | SELECT |
| `aes_papan` (view) | nama, bintang, lencana, lembur, minggu("2026-50") | SELECT |
| `aes_profil` | user_id(uuid, FK auth), kode(redeem/referral), nama, data(jsonb save), bab_max, lv_max, updated_at | privat (auth only) |
| `aes_bug` | pesan, kode, posisi, perangkat (+id, created_at) | INSERT only |
| `aes_ulasan` | id, nama, rating, isi, pentraktir, tampil(bool), balasan, updated_at | RPC only |
| `aes_redeem` | kode + kolom lain (privat) | RPC only |
| `aes_ref` | ref/kode (privat) | RPC only |
| `aes_stat` | ev, bab, lv, n (privat) | RPC only |
| `aes_klaim` | klaim hadiah (privat) | INSERT via Edge Fn |

RPC terkonfirmasi (dipanggil `online.js`): `aes_catat(p jsonb)`, `aes_cek(p_kode)`, `aes_redeem(p_kode,p_pemain)`, `aes_ref_sah(p_ref,p_kode_saya)`, `aes_ref_hitung(p_kode)`, `aes_ambil_bab(p_bab,p_kode)`, `aes_kunci_bab(p_bab,p_ver)`, `aes_hapus_akun()`, `aes_ulas(p_kode,p_nama,p_rating,p_isi)`, `aes_lapor_ulasan(p_id,p_kode)`, `aes_kopi()`, `aes_hadiah_buat(p_kode)`, `aes_papan_kirim(...)`.

**Struktur save game (jsonb `data`)** dari kode client: `nama, namaOk, jk('mas'|'mbak'), intro, baru, tut, coins, jalur('training'|'tes'), tesHRD{skor,dari,tgl}, bs{bab:{stars{},unlocked}}, lewati{}, lencana{}, kuasai{}, kenang{}, meja{tp[],punya{},l{},t}, kode, pack, refN, kilatN, elusN, elusTgl, mode, rel{}, trial, hint/chat flags`.

## 6. Pola Arsitektur & Auth Referensi

- Client-first: game jalan 100% offline; semua fitur online adalah lapisan opsional (`window.AES` API surface).
- Auth: hanya Google (OIDC ID token + nonce,-popup ITP/FedCM). Tidak ada email/password.
- RBAC: admin berdasarkan email (`ADMIN_EMAIL`) → fitur tulis admin via RLS di Supabase.
- Keamanan referensi: publishable key publik (wajar utk Supabase), RLS membatasi tulis/baca; rate limit di level PostgREST/Cloudflare (tidak terlihat dari client).
- Anti-abuse redeem/referral/ulasan: lewat Postgres functions (validasi server-side), bukan dari client.

## 7. Rencana Re-Arsitektur (target repo ini)

| Bagian | Keputusan | Alasan |
|---|---|---|
| FE | **Next.js 15 + TypeScript**, game engine vanilla dipertahankan 1:1 (disajikan sebagai aset statis + shim TS) | Referensi vanilla; rewrite total = risiko regresi tinggi & bukan "mirror" |
| FE online | `online.js` ditulis ulang → `AES` shim TypeScript dengan surface API **identik** ke game | Game code tidak disentuh; backendourselves |
| BE | **Node.js + Express + TypeScript**, modular controller/service/repo | Scope minta REST + struktur modular |
| DB | **Postgres + Prisma** (migration, seed, index, constraint) | 1:1 dgn model Supabase, self-hostable |
| Auth | Google OIDC (verifikasi ID token server-side) + JWT access/refresh, HttpOnly SameSite cookie, RBAC admin | Mirror + upgrade keamanan (refresh rotation) |
| RPC→REST | Setiap RPC Supabase dipetakan ke endpoint RESTourselves | + rate limit, zod validation, audit log |
| Infra | Docker multi-stage, docker-compose (web, api, db), CI GitHub Actions, reverse proxy Caddy (TLS/HSTS) | Scope DevOps |

Detail ERD & API spec: `docs/03-architecture.md`, `docs/04-api.md` (milestone berikutnya).
