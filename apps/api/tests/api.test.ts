import { describe, it, expect, beforeAll, afterAll, beforeEach, vi } from 'vitest';
import request from 'supertest';

let ADMIN_EMAIL = 'admin@example.com';

const GoogleMock = vi.hoisted(() => {
  const tokens: Record<string, { sub: string; email: string; name?: string; picture?: string }> = {
    'kk-player1-bbbbbbbbbbbbbbbbbbbb': { sub: 'sub-p1', email: 'p1@example.com', name: 'Player Satu' },
    'kk-player2-cccccccccccccccccccccccc': { sub: 'sub-p2', email: 'p2@example.com', name: 'Player Dua' },
  };
  return { tokens };
});

vi.mock('google-auth-library', () => {
  class OAuth2Client {
    async verifyIdToken({ idToken }: { idToken: string }) {
      const p = GoogleMock.tokens[idToken];
      if (!p) throw new Error('token tidak dikenal');
      return { getPayload: () => p };
    }
  }
  return { OAuth2Client };
});

let app: import('express').Express;

beforeAll(async () => {
  const mod = await import('../src/app.js');
  const { env } = await import('../src/config.js');
  ADMIN_EMAIL = env.ADMIN_EMAIL || 'admin@example.com';
  GoogleMock.tokens['kk-admin-aaaaaaaaaaaaaaaaaaaa'] = {
    sub: 'sub-admin',
    email: ADMIN_EMAIL,
    name: 'Admin Demo',
  };
  app = mod.createApp();
});

beforeEach(async () => {
  const { prisma } = await import('../src/lib/prisma.js');
  await prisma.$executeRawUnsafe(
    'TRUNCATE "AuditLog","PapanEntry","Referral","Ulasan","RedeemUse","RedeemCode","Traktir","Klaim","Bug","Stat","Profile","RefreshToken","Rilis","Info" RESTART IDENTITY CASCADE',
  );
});

afterAll(async () => {
  const { prisma } = await import('../src/lib/prisma.js');
  await prisma.$disconnect();
});

async function login(token: string) {
  const res = await request(app).post('/api/auth/google').send({ credential: token });
  expect(res.status).toBe(200);
  return { accessToken: res.body.accessToken as string, cookie: res.headers['set-cookie'] as string };
}

const bearer = (t: string) => ({ Authorization: `Bearer ${t}` });

describe('auth', () => {
  it('login google admin → role admin + cookie refresh', async () => {
    const { accessToken } = await login('kk-admin-aaaaaaaaaaaaaaaaaaaa');
    const res = await request(app).get('/api/auth/me').set(bearer(accessToken));
    expect(res.status).toBe(200);
    expect(res.body.user.email).toBe(ADMIN_EMAIL);
    expect(res.body.user.admin).toBe(true);
  });

  it('login google player → bukan admin', async () => {
    const { accessToken, cookie } = await login('kk-player1-bbbbbbbbbbbbbbbbbbbb');
    const res = await request(app).get('/api/auth/me').set(bearer(accessToken));
    expect(res.body.user.admin).toBe(false);
    expect(String(cookie)).toMatch(/aes_rt=/);
  });

  it('refresh rotasi cookie + replay ditolak', async () => {
    const { cookie } = await login('kk-player1-bbbbbbbbbbbbbbbbbbbb');
    const r1 = await request(app).post('/api/auth/refresh').set('Cookie', cookie);
    expect(r1.status).toBe(200);
    expect(r1.body.accessToken).toBeTruthy();
    // cookie lama sudah dirotasi → refresh dengan cookie lama harus 401/400
    const r2 = await request(app).post('/api/auth/refresh').set('Cookie', cookie);
    expect([400, 401]).toContain(r2.status);
  });

  it('logout memutuskan refresh', async () => {
    const { cookie } = await login('kk-player1-bbbbbbbbbbbbbbbbbbbb');
    const out = await request(app).post('/api/auth/logout').set('Cookie', cookie);
    expect(out.status).toBe(200);
    const r = await request(app).post('/api/auth/refresh').set('Cookie', cookie);
    expect(r.status).toBe(400);
  });

  it('hapus akun menghapus profil', async () => {
    const { accessToken } = await login('kk-player1-bbbbbbbbbbbbbbbbbbbb');
    await request(app).put('/api/profile').set(bearer(accessToken)).send({ data: { nama: 'x' } });
    const del = await request(app).delete('/api/auth/account').set(bearer(accessToken));
    expect(del.status).toBe(200);
    const me = await request(app).get('/api/auth/me').set(bearer(accessToken));
    expect(me.status).toBe(401);
  });

  it('me tanpa token → 200 user null (anon)', async () => {
    const r = await request(app).get('/api/auth/me');
    expect(r.status).toBe(200);
    expect(r.body.user).toBe(null);
  });
});

describe('redeem & profil', () => {
  it('kredensial google tak dikenal → 400', async () => {
    const r = await request(app).post('/api/auth/google').send({ credential: 'tok-tidak-ada' });
    expect([400, 401]).toContain(r.status);
  });

  it('cek kode valid tanpa login', async () => {
    const { prisma } = await import('../src/lib/prisma.js');
    await prisma.redeemCode.create({ data: { kode: 'ABC123', hadiah: { coins: 5 } } });
    const r = await request(app).post('/api/redeem/cek').send({ kode: 'abc123' });
    expect(r.status).toBe(200);
    expect(r.body.valid).toBe(true);
    expect(r.body.hadiah.coins).toBe(5);
  });

  it('redeem berhasil → sekali pakai per pemain', async () => {
    const { prisma } = await import('../src/lib/prisma.js');
    await prisma.redeemCode.create({ data: { kode: 'REDEEM1', hadiah: { coins: 100 }, maxUses: 100 } });
    const a = await login('kk-player1-bbbbbbbbbbbbbbbbbbbb');
    const ok = await request(app).post('/api/redeem').set(bearer(a.accessToken)).send({ kode: 'REDEEM1' });
    expect(ok.status).toBe(200);
    expect(ok.body.ok).toBe(true);
    expect(ok.body.hadiah.coins).toBe(100);
    const again = await request(app).post('/api/redeem').set(bearer(a.accessToken)).send({ kode: 'REDEEM1' });
    expect(again.status).toBe(400);
  });

  it('simpan/ambil profil roundtrip + merge data', async () => {
    const a = await login('kk-player1-bbbbbbbbbbbbbbbbbbbb');
    const payload = { nama: 'Fatih', data: { coins: 7, bs: { 1: { stars: { 1: 3 }, unlocked: 4 } }, jalur: 'tes' }, bab_max: 2, lv_max: 3, skor: 5 };
    await request(app).put('/api/profile').set(bearer(a.accessToken)).send(payload);
    const r = await request(app).get('/api/profile').set(bearer(a.accessToken));
    expect(r.status).toBe(200);
    expect(r.body.profil.data.coins).toBe(7);
    expect(r.body.profil.data.bs[1].unlocked).toBe(4);
  });
});

describe('statistik, papan, ulasan, referral', () => {
  it('catatStat batch upsert & tidak double count overflow', async () => {
    await request(app).post('/api/stat').send({ p: [{ ev: 'lulus', bab: 1, lv: 2, n: 3 }] });
    await request(app).post('/api/stat').send({ p: [{ ev: 'lulus', bab: 1, lv: 2, n: 2 }] });
    const { prisma } = await import('../src/lib/prisma.js');
    const row = await prisma.stat.findFirst();
    expect(row?.n).toBe(5);
  });

  it('papan kirim (login) & baca leaderboard minggu', async () => {
    const a = await login('kk-player1-bbbbbbbbbbbbbbbbbbbb');
    const { mingguISO } = await import('../src/lib/tokens.js');
    const minggu = mingguISO();
    const kirim = await request(app)
      .post('/api/papan')
      .set(bearer(a.accessToken))
      .send({ nama: 'Fatih', bintang: 30, lencana: 2, lembur: 1, minggu });
    expect(kirim.status).toBe(200);
    const get = await request(app).get('/api/papan?minggu=' + minggu);
    expect(get.status).toBe(200);
    expect(get.body[0]).toMatchObject({ nama: 'Fatih', bintang: 30, lembur: 1 });
    // submit ulang → skor terbaik (tidak turun)
    await request(app)
      .post('/api/papan')
      .set(bearer(a.accessToken))
      .send({ nama: 'Fatih', bintang: 10, lencana: 2, lembur: 1, minggu });
    const get2 = await request(app).get('/api/papan?minggu=' + minggu);
    expect(get2.body[0].bintang).toBe(30);
  });

  it('papan anonim → 401', async () => {
    const r = await request(app).post('/api/papan').send({ nama: 'x', bintang: 1, lencana: 0, lembur: 0 });
    expect(r.status).toBe(401);
  });

  it('tulis ulasan (anon w/ kode) & filter tampil', async () => {
    const r = await request(app)
      .post('/api/ulasan')
      .send({ kode: 'AAA111', nama: 'Anonim', rating: 5, isi: 'Bagus' });
    expect(r.status).toBe(200);
    const list = await request(app).get('/api/ulasan');
    expect(list.body).toHaveLength(0); // default tampil=false → moderasi
    const { prisma } = await import('../src/lib/prisma.js');
    await prisma.ulasan.updateMany({ data: { tampil: true } });
    const list2 = await request(app).get('/api/ulasan');
    expect(list2.body).toHaveLength(1);
    expect(list2.body[0].updated_at).toBeTruthy();
  });

  it('lapor ulasan & laporan terhitung', async () => {
    const r = await request(app).post('/api/ulasan').send({ kode: 'AAA222', nama: 'Anonim', rating: 1, isi: 'Jelek' });
    const id = r.body.id;
    const l = await request(app).post(`/api/ulasan/${id}/lapor`).send({ kode: 'XXX999' });
    expect(l.status).toBe(200);
    const { prisma } = await import('../src/lib/prisma.js');
    expect((await prisma.ulasan.findUnique({ where: { id } }))?.laporan).toBe(1);
  });

  it('ref sah sekali saja', async () => {
    const a = await login('kk-player1-bbbbbbbbbbbbbbbbbbbb');
    const b = await login('kk-player2-cccccccccccccccccccccccc');
    const kodeSaya = (await import('../src/lib/prisma.js')).prisma;
    const u1 = await kodeSaya.user.findFirst({ where: { email: 'p1@example.com' } });
    const u2 = await kodeSaya.user.findFirst({ where: { email: 'p2@example.com' } });
    const sah = await request(app)
      .post('/api/ref/sah')
      .set(bearer(b.accessToken))
      .send({ ref: u1.kode, kode_saya: u2.kode });
    expect(sah.status).toBe(200);
    expect(sah.body.hasil).toBe('sah');
    const sah2 = await request(app)
      .post('/api/ref/sah')
      .set(bearer(b.accessToken))
      .send({ ref: u1.kode, kode_saya: u2.kode });
    expect(sah2.body.hasil).toBe('sudah');
    const hitung = await request(app).get(`/api/ref/${u1.kode}`);
    expect(hitung.body.jumlah).toBe(1);
  });
});

describe('rilis & klaim', () => {
  it('bab belum rilis terkunci', async () => {
    const { prisma } = await import('../src/lib/prisma.js');
    await prisma.rilis.create({
      data: { bab: 50, judul: 'Masa Depan', rilisAt: new Date('2030-01-01T12:00:00Z'), awalJam: 6 },
    });
    const r = await request(app).get('/api/bab/50');
    expect(r.status).toBe(200);
    expect(r.body.terkunci).toBe(true);
    expect(r.body.buka_pada).toBe('2030-01-01T18:00:00.000Z'); // rilisAt + awalJam 06:00
  });

  it('bab yang sudah rilis terbuka + konten', async () => {
    const { prisma } = await import('../src/lib/prisma.js');
    await prisma.rilis.create({
      data: {
        bab: 100,
        judul: 'Tahun Baru',
        rilisAt: new Date('2020-01-01T12:00:00Z'),
        awalJam: 0,
        konten: { soal: 'hello' },
      },
    });
    const r = await request(app).get('/api/bab/100');
    expect(r.status).toBe(200);
    expect(r.body.terkunci).toBe(false);
    expect(r.body.konten).toEqual({ soal: 'hello' });
  });

  it('bab yang terjadwal tapi isinya belum diunggah tidak boleh terbuka kosong', async () => {
    const { prisma } = await import('../src/lib/prisma.js');
    await prisma.rilis.create({
      data: { bab: 98, judul: 'Isi Belum', rilisAt: new Date('2020-01-01T12:00:00Z'), awalJam: 0 },
    });
    const r = await request(app).get('/api/bab/98');
    expect(r.status).toBe(200);
    expect(r.body.terkunci).toBe(true);
    expect(String(r.body.pesan)).toMatch(/isi/i);
  });

  it('admin unggah isi bab → bab siap dimainkan setelah jadwal', async () => {
    const a = await login('kk-admin-aaaaaaaaaaaaaaaaaaaa');
    const up = await request(app).post('/api/admin/bab').set(bearer(a.accessToken)).send({ bab: 97, data: { t: 'Bab 97 uji', lv: [{ t: 'lv1' }, { t: 'lv2' }] } });
    expect(up.status).toBe(200);
    await request(app).put('/api/admin/rilis/97').set(bearer(a.accessToken)).send({ rilis_at: new Date('2020-01-01T12:00:00Z').toISOString(), awal_jam: 0 });
    const r = await request(app).get('/api/bab/97');
    expect(r.body.terkunci).toBe(false);
    expect(r.body.konten.lv).toHaveLength(2);
  });

  it('klaim traktiran: cocok sekali, lalu sudah / tak cocok', async () => {
    const { prisma } = await import('../src/lib/prisma.js');
    await prisma.traktir.create({ data: { nama: 'Budi', jumlah: 2, pesan: 'kopi' } });
    const k1 = await request(app).post('/api/klaim').send({ kode: 'KLAM1', nama: 'Budi', jumlah: 2 });
    expect(k1.status).toBe(200);
    expect(k1.body.ok).toBe(true);
    const k2 = await request(app).post('/api/klaim').send({ kode: 'KLAM1', nama: 'Budi', jumlah: 2 });
    expect(k2.body.alasan).toBe('sudah');
    const k3 = await request(app).post('/api/klaim').send({ kode: 'KLAM1', nama: 'Budi', jumlah: 99 });
    expect(k3.body.alasan).toBe('tidak_cocok');
    const cek = await request(app).get('/api/klaim/cek/KLAM1');
    expect(cek.status).toBe(200);
    expect(cek.body.jumlah).toBe(1);
    const cek0 = await request(app).get('/api/klaim/cek/TIDAKADA');
    expect(cek0.body.jumlah).toBe(0);
  });

  it('traktir & hadiah: daftar para pentraktir + buat kode hadiah', async () => {
    const { prisma } = await import('../src/lib/prisma.js');
    await prisma.traktir.create({ data: { nama: 'Ana', jumlah: 1, pesan: 'makan' } });
    const list = await request(app).get('/api/traktir');
    expect(list.status).toBe(200);
    expect(list.body.some((t: { nama: string }) => t.nama === 'Ana' && t.pesan === 'makan')).toBe(true);
    const h = await request(app).post('/api/hadiah').send({ kode: 'HADIAH1' });
    expect(h.status).toBe(200);
    expect(typeof h.body.ok).toBe('boolean');
  });

  it('lapor bug tidak valid → 400', async () => {
    const r = await request(app).post('/api/bug').send({ pesan: '' });
    expect(r.status).toBe(400);
  });
});

describe('admin', () => {
  it('admin butuh auth & role', async () => {
    expect((await request(app).get('/api/admin/ringkas')).status).toBe(401);
    const p = await login('kk-player1-bbbbbbbbbbbbbbbbbbbb');
    expect((await request(app).get('/api/admin/ringkas').set(bearer(p.accessToken))).status).toBe(403);
  });

  it('admin buat kode redeem & moderasi ulasan', async () => {
    const a = await login('kk-admin-aaaaaaaaaaaaaaaaaaaa');
    const created = await request(app)
      .post('/api/admin/kode')
      .set(bearer(a.accessToken))
      .send({ hadiah: { coins: 50 }, maxUses: 3 });
    expect(created.status).toBe(200);
    expect(created.body).toHaveLength(1);
    expect(created.body[0].kode).toMatch(/^TRAKTIR-[A-Z0-9]{8}$/);
    const ulasan = await request(app).post('/api/ulasan').send({ kode: 'BBB333', nama: 'X', rating: 2, isi: 'kaku' });
    const patched = await request(app).patch(`/api/admin/ulasan/${ulasan.body.id}`).set(bearer(a.accessToken)).send({ tampil: true });
    expect(patched.status).toBe(200);
    expect(patched.body.tampil).toBe(true);
    expect((await request(app).get('/api/ulasan')).body).toHaveLength(1);
    const ringkas = await request(app).get('/api/admin/ringkas').set(bearer(a.accessToken));
    expect(ringkas.body.ulasan_menunggu).toBe(0);
  });

  it('admin upsert rilis & kunci bab', async () => {
    const a = await login('kk-admin-aaaaaaaaaaaaaaaaaaaa');
    const r = await request(app)
      .put('/api/admin/rilis/77')
      .set(bearer(a.accessToken))
      .send({ judul: 'Bab Uji', rilis_at: new Date().toISOString(), awal_jam: 0, konten: { a: 1 } });
    expect(r.status).toBe(200);
    const kunci = await request(app).post('/api/admin/rilis/77/kunci').set(bearer(a.accessToken)).send({ terkunci: true });
    expect(kunci.status).toBe(200);
    expect(kunci.body.terkunci).toBe(true);
    const ambil = await request(app).get('/api/bab/77');
    expect(ambil.body.terkunci).toBe(true);
  });

  it('admin list bug/pemain/ref/stat/info', async () => {
    const a = await login('kk-admin-aaaaaaaaaaaaaaaaaaaa');
    await request(app).post('/api/bug').send({ pesan: 'error bukti' });
    const bug = await request(app).get('/api/admin/bug').set(bearer(a.accessToken));
    expect(bug.body).toHaveLength(1);
    const fixed = await request(app).patch(`/api/admin/bug/${bug.body[0].id}`).set(bearer(a.accessToken)).send({ selesai: true });
    expect(fixed.status).toBe(200);
    expect(fixed.body.selesai).toBe(true);
    expect((await request(app).get('/api/admin/pemain').set(bearer(a.accessToken))).body.length).toBeGreaterThanOrEqual(1);
    expect((await request(app).get('/api/admin/stat').set(bearer(a.accessToken))).body).toBeInstanceOf(Array);
    const info = await request(app).get('/api/admin/info').set(bearer(a.accessToken));
    expect(info.status).toBe(200);
    expect(typeof info.body.kopi_target).toBe('number');
    const ref = await request(app).get('/api/admin/ref').set(bearer(a.accessToken));
    expect(ref.status).toBe(200);
    expect(Array.isArray(ref.body.top)).toBe(true);
    expect(ref.body.harian).toHaveLength(14);
    expect(Array.isArray(ref.body.terbaru)).toBe(true);
  });

  it('admin buat banyak kode dengan awalan & catatan', async () => {
    const a = await login('kk-admin-aaaaaaaaaaaaaaaaaaaa');
    const r = await request(app)
      .post('/api/admin/kode')
      .set(bearer(a.accessToken))
      .send({ jumlah: 3, awalan: 'UJI', catatan: 'tes', maxUses: 2 });
    expect(r.status).toBe(200);
    expect(r.body).toHaveLength(3);
    expect(r.body.every((k: { kode: string; catatan: string | null; maxUses: number }) => k.kode.startsWith('UJI-') && k.catatan === 'tes' && k.maxUses === 2)).toBe(true);
  });

  it('admin toggle tampil traktiran & hapus', async () => {
    const a = await login('kk-admin-aaaaaaaaaaaaaaaaaaaa');
    const created = await request(app).post('/api/kopi').send({ nama: 'Panel' });
    const list = await request(app).get('/api/admin/traktir').set(bearer(a.accessToken));
    const row = list.body.find((t: { nama: string | null }) => t.nama === 'Panel');
    expect(row).toBeTruthy();
    const patched = await request(app).patch(`/api/admin/traktir/${row.id}`).set(bearer(a.accessToken)).send({ tampil: false });
    expect(patched.status).toBe(200);
    expect(patched.body.tampil).toBe(false);
    const del = await request(app).delete(`/api/admin/traktir/${row.id}`).set(bearer(a.accessToken));
    expect(del.status).toBe(204);
  });

  it('admin stat bisa difilter dari tanggal & paginasi', async () => {
    const a = await login('kk-admin-aaaaaaaaaaaaaaaaaaaa');
    await request(app).post('/api/stat').send({ p: [{ ev: 'tes_bab', bab: 1, lv: 1, n: 3 }, { ev: 'tes_bab2', bab: 1, lv: 2, n: 4 }] });
    const today = new Date().toISOString().slice(0, 10);
    const r = await request(app).get(`/api/admin/stat?from=${today}&limit=100`).set(bearer(a.accessToken));
    expect(r.status).toBe(200);
    expect(r.body.some((s: { ev: string }) => s.ev === 'tes_bab')).toBe(true);
    const paged = await request(app).get(`/api/admin/stat?from=${today}&limit=1&offset=1`).set(bearer(a.accessToken));
    expect(paged.body).toHaveLength(1);
  });

  it('admin unggah isi bab, batal jadwal, hapus kode, pemain & ulasan', async () => {
    const a = await login('kk-admin-aaaaaaaaaaaaaaaaaaaa');
    const up = await request(app).post('/api/admin/bab').set(bearer(a.accessToken)).send({ bab: 99, data: { t: 'Bab 99 uji', lv: [{ t: 'lv1' }] } });
    expect(up.status).toBe(200);
    expect(up.body).toMatchObject({ ok: true, lv: 1 });
    const got = await request(app).get('/api/admin/bab/99').set(bearer(a.accessToken));
    expect(got.body.konten.lv).toHaveLength(1);
    const canc = await request(app).put('/api/admin/rilis/99').set(bearer(a.accessToken)).send({ rilis_at: null });
    expect(canc.status).toBe(200);
    expect(canc.body.rilisAt).toBeNull();
    const ambil = await request(app).get('/api/bab/99');
    expect(ambil.body.terkunci).toBe(true);
    expect(ambil.body.buka_pada).toBeNull();

    const k = await request(app).post('/api/admin/kode').set(bearer(a.accessToken)).send({ jumlah: 1, awalan: 'HAPUS' });
    expect((await request(app).delete(`/api/admin/kode/${k.body[0].id}`).set(bearer(a.accessToken))).status).toBe(204);

    const pemain = await request(app).get('/api/admin/pemain').set(bearer(a.accessToken));
    expect(pemain.body.length).toBeGreaterThanOrEqual(1);
    expect(pemain.body[0]).toMatchObject({ user_id: expect.any(String), kode: expect.any(String), bab_max: expect.any(Number), lv_max: expect.any(Number), created_at: expect.any(String), updated_at: expect.any(String) });
    const cek = await request(app).get(`/api/admin/pemain/cek/${pemain.body[0].kode}`).set(bearer(a.accessToken));
    expect(cek.status).toBe(200);
    expect(typeof cek.body.pentraktir).toBe('boolean');
    expect(typeof cek.body.ref).toBe('number');

    const ul = await request(app).post('/api/ulasan').send({ kode: 'UJI12345', nama: 'Uji', rating: 5, isi: 'isi ulasan moderasi' });
    expect(ul.status).toBe(200);
    const tinjau = await request(app).patch(`/api/admin/ulasan/${ul.body.id}`).set(bearer(a.accessToken)).send({ tinjau: true });
    expect(tinjau.body.laporan).toBe(0);
    const balas = await request(app).patch(`/api/admin/ulasan/${ul.body.id}`).set(bearer(a.accessToken)).send({ balasan: 'Bagus' });
    expect(balas.body.balasan).toBe('Bagus');
    expect(balas.body.balasAt).toBeTruthy();
    const del = await request(app).delete(`/api/admin/ulasan/${ul.body.id}`).set(bearer(a.accessToken));
    expect(del.status).toBe(204);

    // Extra branch coverage without exceeding loginLimiter (20/15m)
    const cfg = await request(app).get('/api/auth/config');
    expect(cfg.status).toBe(200);
    expect(cfg.body).toHaveProperty('googleClientId');
    const meCookie = await request(app).get('/api/auth/me').set('Cookie', a.cookie);
    expect(meCookie.status).toBe(200);
    expect(meCookie.body.user.email).toBe(ADMIN_EMAIL);
    const cekMissing = await request(app).post('/api/redeem/cek').send({ kode: 'NOPE999' });
    expect(cekMissing.status).toBe(200);
    expect(cekMissing.body.valid).toBe(false);
    const redeemMissing = await request(app).post('/api/redeem').set(bearer(a.accessToken)).send({ kode: 'NOPE999' });
    expect(redeemMissing.status).toBe(400);
    expect(redeemMissing.body.ok).toBe(false);
    expect((await request(app).get('/api/info')).status).toBe(200);
    expect((await request(app).get('/api/kopi')).status).toBe(200);
    expect((await request(app).get('/api/does-not-exist')).status).toBe(404);
    expect((await request(app).get('/api/admin/bab/9999').set(bearer(a.accessToken))).status).toBe(404);
    expect((await request(app).get('/api/admin/ref/NOPE999').set(bearer(a.accessToken))).status).toBe(200);
    expect((await request(app).get('/api/admin/info').set(bearer(a.accessToken))).status).toBe(200);
    expect((await request(app).get('/api/admin/ringkas').set(bearer(a.accessToken))).status).toBe(200);
  });
});
