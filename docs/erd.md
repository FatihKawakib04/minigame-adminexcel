# 09 · ERD (skema Prisma 1:1 model referensi)

Skema di `apps/api/prisma/schema.prisma`. Nama kolom di Prisma camelCase; API admin mengembalikan beberapa bentuk snake_case (lihat §Pemetaan). `Stat` dan `Ulasan` punya kolom `tgl`/`laporan`/`balasAt` yang dipetakan ke snake_case di layanan.

## Entitas

```
User 1───1 Profile
User 1───* RefreshToken
User 1───* RedeemCode <─ RedeemUse (uniquekodeId,userId)
User 1───* Klaim (userId nullable, SetNull)
User 1───* Traktir (userId nullable, SetNull)  [relasi "TraktirUser"]
User 1───* Ulasan (userId nullable, SetNull)
User 1───* PapanEntry (userId nullable, SetNull)
User 1───* Referral pemilik (Pemilik) & pemakai (Pemakai, unik pemakaiId)
User 1───* AuditLog (userId nullable)
Rilis 1───1 konten Json (konten)
RedeemCode 1───* RedeemUse
Klaim *─1 Traktir (traktirId unik; klaim otomatis menandai traktiran dipakai)
```

| Model | Tujuan | Kolom inti | Indeks/constraint |
|---|---|---|---|
| `User` | Akun Google (sub), kode pemain/referal, flag admin | `id` uuid, `email` unik, `googleSub` unik null, `nama`, `avatar`, `isAdmin`, `kode` unik, `createdAt`, `updatedAt` | `email`, `googleSub`, `kode` unik |
| `Profile` | Save game + progres | `userId` pk/fk, `nama`, `data` jsonb, `babMax`, `lvMax`, `skor`, `updatedAt` | pk `userId` |
| `RefreshToken` | Sesi refresh ter-rotasi | `id`, `tokenHash` unik, `userId`, `expiresAt`, `revokedAt`, `createdAt`, `ip` | unik hash, index userId |
| `RedeemCode` | Kode redeem/akses bab | `id`, `kode` unik, `hadiah` jsonb, `maxUses`, `dipakai`, `aktif`, `expiresAt`, `catatan`, `createdAt` | unik kode |
| `RedeemUse` | Pakai kode per pemain | `id`, `kodeId`, `userId`, `dipakaiAt` | unik (`kodeId`,`userId`) |
| `Klaim` | Klaim hadiah traktiran otomatis | `id`, `kode?` null, `userId?` null, `nama`, `kontak`, `ip`, `hadiah` jsonb, `traktirId` unik null, `dibuatAt` | index kode/traktirId |
| `Bug` | Laporan bug | `id` autoincrement, `pesan` text, `selesai`, `kode`, `posisi`, `perangkat`, `userId`, `ip`, `dibuatAt` | index dibuatAt desc |
| `Ulasan` | Ulasan + moderasi + balasan | `id`, `userId?`, `kode?`, `nama`, `rating` 1–5, `isi` text, `pentraktir`, `tampil` default false, `balasan?`, `balasAt?`, `laporan`, `dibuatAt`, `updatedAt` | index (tampil, updatedAt desc) |
| `Stat` | Counter event harian (upsert) | `id`, `ev`, `bab`, `lv`, `n`, `tgl`, `updatedAt` | unik (`ev`,`bab`,`lv`,`tgl`) |
| `Referral` | Ajakan teman yang sah | `id`, `pemilikKode`, `pemilikId`, `pemakaiId` unik, `sah` default false, `dibuatAt` | index pemilikKode, unik pemakaiId |
| `Rilis` | Jadwal & konten bab | `bab` pk, `judul`, `rilisAt?` null, `awalJam` default 6, `konten?` jsonb null, `versi`, `terkunci` default false | index rilisAt |
| `Info` | Pengumuman + target kopi (baris 1) | `id` pk=1, `pengumuman?`, `pengumumanAktif`, `kopiTarget` default 20, `kopiHadiah?`, `kopiCount`, `updatedAt` | pk |
| `PapanEntry` | Peringkat mingguan | `id`, `userId?`, `nama`, `bintang`, `lencana`, `lembur`, `minggu` "YYYY-W", `dikirimAt` | unik (userId,minggu), index (minggu, bintang desc) |
| `Traktir` | Donasi/pentraktiran | `id`, `userId?`, `nama?`, `pesan?`, `jumlah`, `ip`, `tampil` default true, `dibuatAt` | index dibuatAt desc |
| `AuditLog` | Jejak aksi admin/keamanan | `id`, `userId?`, `aksi`, `meta` jsonb, `ip`, `dibuatAt` | index dibuatAt desc, userId |

## Relasi & perilaku

- `Profile.userId` cascade delete (hapus akun menghapus profil/save game).
- `RefreshToken`, `RedeemUse`, `Ulasan`, `Klaim`, `Traktir`, `PapanEntry` userId nullable dengan `onDelete: SetNull` (kode tetap/analitik tetap setelah akun hilang; `Traktir.user` juga SetNull).
- `Referral.pemakaiId` unik: satu pemain hanya bisa jadi teman satu kali; `sah` di-set saat `/api/ref/sah` berhasil.
- `Klaim.traktirId` unik: klaim otomatis cocok traktiran (nama + nominal ≤3 hari) dan menandai traktiran itu dipakai; ulang klaim → `sudah`.
- `Stat` unik per event/bab/level/tanggal: `POST /api/stat` menambahkan `n` (upsert), jadi batch tidak double-count.
- `Rilis.konten` null = bab belum ada isi; `ambilBab` mengembalikan `terkunci: true` (bukan konten kosong).
- `Info` satu baris (`id = 1`), disimpan/diambil snake_case (`kopi_target`, `kopi_hadiah`, `kopi_count`, `pengumuman_aktif`).

## Pemetaan API ↔ DB (ringkas)

| Prisma | REST (admin/game) | Catatan |
|---|---|---|
| `rilisAt` / `awalJam` / `createdAt` / `updatedAt` / `balasAt` / `maxUses` | `rilis_at` / `awal_jam` / `created_at` / `updated_at` / `balas_at` / `max_uses` | admin.html memakai `s2k` (camel→snake rekursif) |
| `laporan` | `laporan` (bukan `lapor`) | UI deriva `tinjau = laporan >= 3` |
| `traktirId` | `traktir_id` | klaim otomatis |
| `hadiah` jsonb | `hadiah` | `{pesan}` untuk klaim, `{coins,paket,aksesBab}` untuk redeem |
| `data` jsonb | `data` | save game utuh (bukan didekompose) |

## Migrasi

| Nama | Isi |
|---|---|
| `20261222073833_init` | Skema awal (13 model + audit) |
| `20261222080000_traktir_klaim` | `Klaim.kode` nullable, `Traktir.traktirId` unik/pesan |
| `20261222090000_admin_extras` | `Stat.tgl` + unique (ev,bab,lv,tgl), `Bug.selesai`, `Traktir.tampil`, `RedeemCode.catatan` |
| `20261222100000_traktir_user` | `Traktir.userId` FK + relasi `user` |
| `20261222110000_admin_fields` | `Rilis.rilisAt` nullable, `Ulasan.balasAt` |

Index kunci: `Stat(ev,bab,lv,tgl)`, `Ulasan(tampil, updatedAt desc)`, `Bug(dibuatAt desc)`, `Traktir(dibuatAt desc)`, `Referral(pemilikKode)`, `PapanEntry(minggu, bintang desc)`, `RefreshToken(userId)`, `AuditLog(dibuatAt desc, userId)`. Seed: `Info` baris 1, `Rilis` bab 4–9 (judul + jadwal contoh Des 2026, `konten` null), kode `DEMO10`.