import { prisma } from '../lib/prisma.js';
import { badRequest, forbidden, notFound } from '../lib/errors.js';

// == Rilis bab bertahap (aes_rilis, aes_ambil_bab, aes_kunci_bab) ==

export async function daftarRilis() {
  const rows = await prisma.rilis.findMany({ orderBy: { bab: 'asc' } });
  return rows.map((r) => ({
    bab: r.bab,
    judul: r.judul,
    rilis_at: r.rilisAt.toISOString(),
    awal_jam: r.awalJam,
    // gerbang: buka kalau sekarang >= jam rilis (WIB = UTC+7) ATAU admin kirim kode akses
    buka_mulai: new Date(r.rilisAt.getTime() + r.awalJam * 3600 * 1000).toISOString(),
    terkunci: r.terkunci,
  }));
}

export async function ambilBab(bab: number, kode?: string | null, adminKode?: string | null) {
  const row = await prisma.rilis.findUnique({ where: { bab } });
  if (!row) throw notFound('Bab tidak ditemukan');
  const bukaPada = new Date(row.rilisAt.getTime() + row.awalJam * 3600 * 1000);
  const boleh =
    !row.terkunci &&
    (new Date() >= bukaPada || (kode && (await kodeAksesValid(kode))));
  if (!boleh) {
    return { terkunci: true, buka_pada: bukaPada.toISOString(), pesan: 'Bab belum rilis. Nunggu ya!' };
  }
  return { terkunci: false, bab: row.bab, judul: row.judul, versi: row.versi, konten: row.konten };
}

async function kodeAksesValid(kode: string): Promise<boolean> {
  const row = await prisma.redeemCode.findUnique({ where: { kode: kode.toUpperCase() } });
  return !!row && row.aktif && !!((row.hadiah as { aksesBab?: boolean } | null)?.aksesBab);
}

export async function kunciBab(bab: number, versi?: number, terkunci = true) {
  const row = await prisma.rilis.findUnique({ where: { bab } });
  if (!row) throw notFound('Bab tidak ditemukan');
  return prisma.rilis.update({ where: { bab }, data: { terkunci, versi: versi ?? row.versi } });
}

// == Info (aes_info) ==

export async function getInfo() {
  let row = await prisma.info.findUnique({ where: { id: 1 } });
  if (!row) row = await prisma.info.create({ data: { id: 1 } });
  return {
    id: row.id,
    pengumuman: row.pengumuman,
    pengumuman_aktif: row.pengumumanAktif,
    kopi_target: row.kopiTarget,
    kopi_hadiah: row.kopiHadiah,
    kopi_count: row.kopiCount,
    updated_at: row.updatedAt.toISOString(),
  };
}

export async function updateInfo(patch: {
  pengumuman?: string | null;
  pengumuman_aktif?: boolean;
  kopi_target?: number;
  kopi_hadiah?: string | null;
}) {
  const data: {
    pengumuman?: string | null;
    pengumumanAktif?: boolean;
    kopiTarget?: number;
    kopiHadiah?: string | null;
  } = {};
  if (patch.pengumuman !== undefined) data.pengumuman = patch.pengumuman;
  if (patch.pengumuman_aktif !== undefined) data.pengumumanAktif = patch.pengumuman_aktif;
  if (patch.kopi_target !== undefined) data.kopiTarget = patch.kopi_target;
  if (patch.kopi_hadiah !== undefined) data.kopiHadiah = patch.kopi_hadiah;
  await prisma.info.upsert({ where: { id: 1 }, create: { id: 1, ...data }, update: data });
  return getInfo();
}

// == Bug (aes_bug) ==

export async function laporBug(input: { pesan: string; kode?: string; posisi?: string; perangkat?: string }, ip?: string) {
  return prisma.bug.create({
    data: {
      pesan: input.pesan.slice(0, 2000),
      kode: input.kode?.slice(0, 32) ?? null,
      posisi: input.posisi?.slice(0, 200) ?? null,
      perangkat: input.perangkat?.slice(0, 300) ?? null,
      ip: ip ?? null,
    },
  });
}

// == Klaim (Edge Function aes-klaim) ==

export async function klaimHadiah(input: { kode: string; nama?: string; kontak?: string }, ip?: string, userId?: string | null) {
  const kode = input.kode?.toUpperCase?.() ?? '';
  if (!kode) throw badRequest('Kode wajib diisi');
  const row = await prisma.redeemCode.findUnique({ where: { kode } });
  if (!row || !row.aktif) throw notFound('Kode tidak valid');
  if (row.expiresAt && row.expiresAt <= new Date()) throw badRequest('Kode kedaluwarsa');
  if (row.dipakai >= row.maxUses) throw badRequest('Kuota kode habis');
  const created = await prisma.$transaction(async (tx) => {
    const k = await tx.klaim.create({
      data: { kode, userId: userId ?? null, nama: input.nama?.slice(0, 60) ?? null, kontak: input.kontak?.slice(0, 120) ?? null, ip: ip ?? null, hadiah: (row.hadiah as object) },
    });
    await tx.redeemCode.update({ where: { id: row.id }, data: { dipakai: { increment: 1 } } });
    return k;
  });
  return { ok: true, id: created.id, hadiah: created.hadiah };
}

// == Kopi / traktir (aes_kopi, aes_traktir, aes_hadiah_buat) ==

export async function kopiInfo() {
  const info = await getInfo();
  return { kopi_target: info.kopi_target, kopi_count: info.kopi_count, kopi_hadiah: info.kopi_hadiah };
}

export async function traktir(jumlah: number, nama?: string, ip?: string, userId?: string | null) {
  const n = Math.max(1, Math.min(100, jumlah | 0));
  await prisma.traktir.create({ data: { jumlah: n, nama: nama?.slice(0, 40) ?? null, ip: ip ?? null, userId: userId ?? null } });
  const info = await prisma.info.upsert({ where: { id: 1 }, create: { id: 1 }, update: { kopiCount: { increment: n } } });
  return { ok: true, kopi_count: info.kopiCount };
}

// aes_hadiah_buat: buat kode hadiah dari traktiran yang tercapai (admin-ish, sekali per target)
export async function hadiahBuat(kode: string) {
  const info = await getInfo();
  if ((info.kopi_count ?? 0) < info.kopi_target) {
    return { ok: false, message: `Target kopi belum tercapai (${info.kopi_count}/${info.kopi_target})` };
  }
  const { randomKode } = await import('../lib/tokens.js');
  const row = await prisma.redeemCode.create({
    data: { kode: randomKode(), hadiah: { pesan: info.kopi_hadiah ?? 'Hadiah terkasih dari traktiran pemain' }, maxUses: 1 },
  });
  return { ok: true, kode: row.kode };
}

// == Admin helpers ==

export async function adminRingkas() {
  const [pemain, klaimHari, bugBaru, ulasanMenunggu, traktirTotal, statRows, kodeAktif] = await Promise.all([
    prisma.user.count(),
    prisma.klaim.count({ where: { dibuatAt: { gte: new Date(Date.now() - 86400000) } } }),
    prisma.bug.count({ where: { dibuatAt: { gte: new Date(Date.now() - 7 * 86400000) } } }),
    prisma.ulasan.count({ where: { tampil: false } }),
    prisma.traktir.aggregate({ _sum: { jumlah: true } }),
    prisma.stat.findMany({ orderBy: { n: 'desc' }, take: 20 }),
    prisma.redeemCode.count({ where: { aktif: true } }),
  ]);
  return {
    pemain,
    klaim_hari_ini: klaimHari,
    bug_7hari: bugBaru,
    ulasan_menunggu: ulasanMenunggu,
    traktir_total: traktirTotal._sum.jumlah ?? 0,
    kode_aktif: kodeAktif,
    level_populer: statRows.map((s) => ({ ev: s.ev, bab: s.bab, lv: s.lv, n: s.n })),
  };
}

export function ensureAdmin(admin: { admin: boolean }) {
  if (!admin.admin) throw forbidden('Khusus admin');
}
