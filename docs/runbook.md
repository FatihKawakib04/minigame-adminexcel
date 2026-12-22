# 12 · Runbook insiden & operasi

Gunakan urutan: amankan data (backup) → periksa → perbaiki → verifikasi → catat. Jangan jalankan migrasi/drop tanpa backup.

## 1. Cek kesehatan umum

```bash
docker compose ps
curl -fsS http://localhost:3001/healthz          # atau https://DOMAIN/healthz
curl -fsS http://localhost:3001/api/info
curl -fsS http://localhost:3001/api/rilis
docker compose logs --tail=100 api
```

Jika `/healthz` OK tapi web error: cek `docker compose logs web caddy`. Jika API error: cek DB (`pg_isready -h localhost -p 5432 -U aes`) dan log `api`.

## 2. Database tidak menjawab / API 500

```bash
docker compose exec db pg_isready -U aes
docker compose logs --tail=200 db
docker compose exec api npx prisma migrate status
```

- DB mati: `docker compose start db` (dan tunggu healthy), lalu `restart api`.
- Migrate berjalan/tertunda: `docker compose exec api npx prisma migrate deploy` (saat start api sudah otomatis).
- Kerusakan/data aneh: **backup dulu** (`pg_dump -Fc`), baru periksa. Jangan `DROP SCHEMA` di produksi tanpa restore plan.
- Koneksi habis/timeout: cek `DATABASE_URL`, port, password, limit koneksi Postgres, dan apakah api restart loop.

## 3. Login Google bermasalah

```bash
# cek konfigurasi yang terlihat api (tanpa menampilkan secret)
curl -s http://localhost:3001/api/auth/config
docker compose exec api env | grep -E 'GOOGLE_CLIENT_ID|JWT_.*SECRET' | sed 's/=.*/=<set>/'
```

- `googleClientId` kosong → set `GOOGLE_CLIENT_ID`, restart api.
- Token ditolak → client ID tidak cocok/issuer/audience; cek Google Cloud (Web client, origin domain), dan jangan campur client ID server/klien.
- Cookie tidak terkirim → `COOKIE_SECURE` (true hanya HTTPS), origin/CORS, dan path cookie `/api/auth`. Coba devtools: Application → Cookies.
- Setelah mengubah `ADMIN_EMAIL`, pengguna harus login ulang agar flag admin ter-hitung (upsert pada login).

## 4. Admin panel 403 / tidak masuk

1. Pastikan login Google memakai email di `ADMIN_EMAIL` (case-insensitive) atau `User.isAdmin=true`.
2. Cek audit: `docker compose exec db psql -U aes -d aes -c 'SELECT id,aksi,ip,"dibuatAt" FROM "AuditLog" ORDER BY id DESC LIMIT 20;'`
3. Cek user: `SELECT id,email,"isAdmin" FROM "User" ORDER BY "createdAt" DESC LIMIT 10;` (nama tabel case-sensitive di Postgres sesuai Prisma: `"User"`).
4. Jika perlu menyetel admin manual (kecuali sudah benar): `UPDATE "User" SET "isAdmin"=true WHERE email='...';` lalu login ulang. Catat aksi manual ini di log operasi.

## 5. Bab terkunci / kosong / salah jadwal

- Lihat jadwal: `SELECT "bab","judul","rilisAt","awalJam","terkunci","konten" IS NOT NULL AS ada_isi FROM "Rilis" ORDER BY "bab";`
- `rilisAt` adalah UTC; pemain membuka di `rilisAt + awalJam` (jam awal WIB). Hitung ulang dengan `NOW() AT TIME ZONE 'UTC'` dan `AT TIME ZONE 'Asia/Jakarta'`.
- `ada_isi=false` → admin belum unggah konten. Panel `/admin` → Rilis → unggah `babN.json` (butuh array `lv`), atau:
  ```bash
  # contoh upload lewat API (admin token dari login/cookie)
  curl -X POST http://localhost:3001/api/admin/bab -H 'Authorization: Bearer $TOKEN' \
    -H 'Content-Type: application/json' -d '{"bab":4,"data":{"t":"Bab 4","lv":[{"t":"level 1"}]}}'
  ```
  (format `data` harus cocok dengan yang dimakan engine; gunakan panel agar aman.)
- Untuk menandai bab sudah/keluar: `PUT /api/admin/rilis/4` dengan `{rilis_at, awal_jam, judul}`; batal jadwal: `{"rilis_at":null}`; kunci: `POST /api/admin/rilis/4/kunci`.
- Setelah ubah, verifikasi `GET /api/bab/4` (200 `terkunci:false` + `konten`) dan buka di browser (cache: `?r=`/hard reload; `sw.js` mungkin perlu update).

## 6. Kode redeem / klaim / traktir bermasalah

- Kode: `SELECT id,"kode","maxUses","dipakai","aktif","expiresAt" FROM "RedeemCode" ORDER BY "createdAt" DESC LIMIT 20;`
- Pakai salah/tidak valid: cek `aktif`, `expiresAt`, `maxUses` vs `dipakai`, dan `hadiah` (JSON). Nonaktifkan/hapus lewat panel atau `PATCH/DELETE /api/admin/kode/:id`.
- Klaim traktiran: `SELECT id,"kode","nama","traktirId","createdAt" FROM "Klaim" ORDER BY id DESC LIMIT 20;` Pastikan `traktirId` unik (satu traktiran satu klaim). Klaim gagal `tidak_cocok` → nama/nominal harus persis dan dalam 3 hari; `sudah` → `traktirId` sudah punya klaim.
- Paket Pentraktir (`aes_cek`) menghitung klaim per kode: `SELECT "kode", count(*) FROM "Klaim" WHERE "kode" IS NOT NULL GROUP BY "kode" ORDER BY 2 DESC LIMIT 20;`
- Traktiran tampil/sembuh: panel Traktiran (PATCH `tampil`, DELETE). Data listing publik hanya 200 terbaru dan tanpa data sensitif.

## 7. Rate limit / 429

- Auth: 20/15 menit per IP; tulisan: 30/menit; global: 300/menit. Cek log untuk route/IP.
- Jika satu IP abuse: tunggu jendela atau batasi di Caddy/firewall. Jangan menaikkan limit global tanpa alasan; batasi di layer proxy.
- Di belakang proxy, pastikan `X-Forwarded-For` di-set Caddy/load balancer; kalau semua IP terlihat sama, limit akan terlalu ketat.

## 8. Performa lambat / database penuh

```bash
docker compose exec db psql -U aes -d aes -c 'SELECT count(*) FROM "Stat";'
docker compose exec db psql -U aes -d aes -c 'SELECT count(*) FROM "AuditLog";'
docker compose exec db psql -U aes -d aes -c 'SELECT pg_size_pretty(pg_database_size(''aes''));'
```

- `Stat` bertambah per event; pertimbangkan retensi (mis. hapus > 90 hari) sesuai kebijakan — jangan hapus tanpa backup/pertimbangan analitik.
- `AuditLog` jejak audit: pertimbangkan retensi dan arsip, jangan dihapus kecuali disengaja dan terdokumentasi.
- Index kunci sudah ada (`Stat(ev,bab,lv,tgl)`, `Ulasan(tampil,updatedAt DESC)`, dll.). Periksa `EXPLAIN` untuk query admin yang lambat.
- Tingkatkan resource web/api (stateless) dan db; archivasi log pino jika perlu.

## 9. Backup & restore (saat ini)

```bash
docker compose exec db pg_dump -U aes -Fc aes > backup-$(date +%F-%H%M).dump
# restore ke database kosong/baru:
docker compose exec db createdb -U aes aes_restore
docker compose exec -T db pg_restore -U aes -d aes_restore --clean --if-exists < backup-YYYY-MM-DD-HHMM.dump
```

Setelah restore, verifikasi hitungan penting (User, Rilis, RedeemCode, Klaim) dan login/admin. Untuk produsi, jadwalkan backup otomatis + uji restore; jangan hanya andalkan volume.

## 10. Setelah deploy / perubahan konfigurasi (checklist)

1. `docker compose up -d` (atau rebuild) dan lihat log api: `migrate deploy` sukses, tanpa error.
2. `curl /healthz` dan `/api/info` OK.
3. Login Google akun pemain: profil tersimpan, refresh berjalan (buka dua tab, tunggu 15 menit / force 401).
4. Login admin (`ADMIN_EMAIL`): `/admin` terbuka, tab Ringkas berisi angka, ubah non-produksi (mis. tambah kode uji) lalu hapus.
5. Alur pemain: redeem kode uji, klaim traktiran (buat traktir + klaim), baca bab yang tersedia, kirim ulasan/bug, cek papan.
6. Cek cookie/CSP/security header di HTTPS (mis. `curl -I`), dan `COOKIE_SECURE` sesuai protokol.
7. Catat versi commit/image, waktu, perubahan env, dan hasil uji di log operasi.

## 11. Perbaikan cepat yang sering cukup

- Web statis lama: rebuild web (`npm run build -w apps/web`) atau `docker compose up -d --build web`; `online.js` hanya berubah lewat build shim.
- API kode lama: rebuild api dan restart; pastikan migrasi terapkan.
- Session macet: logout/login; atau revoke semua refresh dengan `UPDATE "RefreshToken" SET "revokedAt"=NOW() WHERE "revokedAt" IS NULL;` (semua sesi berakhir).
- Ganti secret JWT: restart api dengan env baru (semua sesi berakhir; refresh tidak bisa dipakai).

## 12. Kapan memanggil dukungan / eskalasi

- Kehilangan data/backup gagal, indikasi kebocoran kredensial, aktivitas admin mencurigakan di `AuditLog`, atau downtime > batas yang disepakati: hentikan perubahan, amankan server, eksekusi backup/restore yang tersimpan, dan eskalasi ke penanggung jawab. Sertakan waktu, gejala, log, dan langkah yang sudah dicoba.