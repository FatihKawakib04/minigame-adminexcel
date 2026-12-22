# 10 · Alur auth (Google OIDC + JWT) & RBAC

Auth referensi hanya Google (A4, N01–N03). Tidak ada email/password, registrasi, reset password, verifikasi email, MFA, atau GitHub OAuth di implementasi ini — bukan karena belum dibuat, tetapi karena fitur itu tidak ada di referensi dan bukan bagian dari replikasi.

## Alur login

```
Browser (index.html/admin.html)
  └─ window.AES.tombolGoogle(el)                     (apps/web/src/aes-shim.ts)
       ├─ GET  /api/auth/config                      → googleClientId
       ├─ muat GIS https://accounts.google.com/gsi/client
       ├─ google.accounts.id.initialize({ client_id, nonce: sha256(rand), callback })
       └─ Google Identity Services → ID token (credential)
  └─ POST /api/auth/google { credential }
       └─ Express authRouter
            ├─ verifyGoogleIdToken(): OAuth2Client.verifyIdToken({ idToken, audience: GOOGLE_CLIENT_ID })
            │   (library memvalidasi signature, issuer, aud, exp)
            ├─ upsertUserFromGoogle(): cari googleSub atau email; buat/update User, kode unik,
            │   isAdmin = (email === ADMIN_EMAIL, case-insensitive)
            ├─ issueSession(): buat refresh token 48 byte random, simpan SHA-256 + expiresAt 30 hari,
            │   set cookie aes_rt (httpOnly, SameSite=Lax, Secure bila COOKIE_SECURE, path=/api/auth)
            └─ respon { accessToken, user }  (access JWT 15 menit: sub, email, admin)
```

Access token disimpan **hanya di memori** shim (bukan localStorage/cookie). Refresh ada di httpOnly cookie, jadi JS tidak bisa dibaca (mitigasi XSS token). Setiap request game memakai `Authorization: Bearer <access>`; jika 401, shim memutar refresh sekali lalu mengulang.

## Refresh, rotasi, logout, hapus akun

- `POST /api/auth/refresh` (cookie `aes_rt`): cari baris `RefreshToken` by `sha256(raw)`. Kalau tidak ada, sudah di-revoke, atau expired → **400** "Sesi berakhir, login lagi". Kalau valid: tandai yang lama revoked, terbitkan refresh baru + access baru (rotasi). Replay token lama ditolak karena `revokedAt` terisi.
- `GET /api/auth/me`: Bearer → verifikasi JWT (`verifyAccess`) dan kembalikan user. Tanpa Bearer tapi ada cookie → putar refresh (sama seperti `/refresh`) dan kembalikan user. Ini dipakai shim saat memulai sesi.
- `POST /api/auth/logout`: revoke refresh yang ada di cookie + hapus cookie (`path=/api/auth`, cocok dengan saat set).
- `DELETE /api/account`: butuh Bearer; `hapusAkun()` menghapus user (Proksi/cascade sesuai skema: `Profile` cascade, relasi lain `SetNull`), lalu revoke refresh + hapus cookie. Audit tidak dicatat untuk delete akun sendiri.

## RBAC

| Level | Cek | Kebijakan |
|---|---|---|
| Tamu | tanpa token | endpoint publik: `/api/info`, `/api/rilis`, `/api/bab/:bab`, `/api/traktir`, `/api/ulasan`, `/api/papan` GET, `/api/redeem/cek`, `/api/klaim/cek/:kode`, `/api/ref/:kode`, `/api/kopi` GET, `/api/bug`, `/api/klaim` (anon boleh) |
| Pemain | Bearer valid (`requireAuth`) | profil, stat, papan POST, ulasan, redeem, klaim, referral, kopi POST, traktir |
| Admin | `requireAdmin`: `User.isAdmin` **atau** email = `ADMIN_EMAIL` (case-insensitive) | semua `/api/admin/*`; 401 tanpa token, 403 kalau bukan admin |

Panel admin (`/admin` → `admin.html`) memanggil `/api/admin/ringkas` lebih dulu; 401/403 membuat panel menampilkan gate login/bukan admin. Semua aksi admin (rilis, kode, klaim, traktir, ulasan, bug, pemain, info) dicatat ke `AuditLog` via `logAudit`.

Kode akses bab (`?kode=` pada `/api/bab/:bab`) adalah `RedeemCode` dengan `hadiah.aksesBab = true`, aktif dan tidak expired — bukan token admin.

## Batasan & kepatuhan ke referensi

- Login memakai **ID token** (GIS popup), bukan authorization code + PKCE. Ini mengikuti referensi; PKCE/auth code adalah opsi lebih kuat untuk server-side flow tapi tidak dipakai di sini (A4).
- Refresh 30 hari, access 15 menit. Tidak ada deteksi keluarga token/token theft beyond rotasi + replay single-use.
- Rate limit: auth 20 permintaan/15 menit per IP, global 300/menit, tulisan 30/menit (Express-rate-limit, `X-Forwarded-For` harus benar di behind proxy — Caddy meneruskannya).
- CORS dari `CORS_ORIGINS` (comma-separated); cookie hanya dikirim ke origin yang sama/terizinkan. Cookie `SameSite=Lax` cocok untuk flow ini; POST lintas site tidak membawa cookie.
- Validasi Zod di setiap body/path/query; error umum `{ error, message }` tanpa stack.
- Secret (`JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`, `GOOGLE_CLIENT_ID`) hanya di server/.env, bukan di bundle klien.

## Uji

`apps/api/tests/api.test.ts` memakai `google-auth-library` ditemock (`GoogleMock`) dengan token `kk-admin-…` (email admin) dan `kk-player1/2-…`, lalu menguji login, refresh rotasi, logout, hapus akun, pembatasan admin (401/403), dan alur game. Jumlah test: lihat `npm test -w apps/api`.