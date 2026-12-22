import { prisma } from '../lib/prisma.js';
import { badRequest, forbidden, notFound } from '../lib/errors.js';

// == Rilis bab bertahap (aes_rilis, aes_ambil_bab, aes_kunci_bab) ==

export async function daftarRilis() {
  const rows = await prisma.rilis.findMany({ orderBy: { bab: 'asc' } });
  return rows.map((r) => ({
    bab: r.bab,
    judul: r.judul,
    rilis_at: r.rilisAt?.toISOString() ?? null,
    awal_jam: r.awalJam,
    // gerbang: buka kalau sekarang >= jam rilis (WIB = UTC+7) ATAU admin kirim kode akses
    buka_mulai: r.rilisAt ? new Date(r.rilisAt.getTime() + r.awalJam * 3600 * 1000).toISOString() : null,
    terkunci: r.terkunci,
  }));
}

export async function ambilBab(bab: number, kode?: string | null, adminKode?: string | null) {
  const row = await prisma.rilis.findUnique({ where: { bab } });
  if (!row) throw notFound('Bab tidak ditemukan');
  const bukaPada = row.rilisAt ? new Date(row.rilisAt.getTime() + row.awalJam * 3600 * 1000) : null;
  // bab yang terjadwal tapi isinya belum diunggah tidak boleh terbuka kosong
  if (!row.konten) {
    return { terkunci: true, buka_pada: bukaPada?.toISOString() ?? null, pesan: 'Bab ini belum punya isi. Admin belum mengunggah konten.' };
  }
  const boleh = !row.terkunci && ((!!bukaPada && new Date() >= bukaPada) || (kode && (await kodeAksesValid(kode))));
  if (!boleh) {
    return { terkunci: true, buka_pada: bukaPada?.toISOString() ?? null, pesan: row.rilisAt ? 'Bab belum rilis. Nunggu ya!' : 'Bab belum dijadwalkan. Tinggal tunggu!' };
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

export async function klaimTraktir(input: { kode: string; nama?: string; jumlah?: number }, ip?: string, userId?: string | null) {
  const nama = input.nama?.slice(0, 40) ?? '';
  const jml = Math.max(1, Math.min(1000, (input.jumlah ?? 0) | 0));
  if (!nama) return { ok: false, alasan: 'tidak_cocok' as const };
  if (ip && (await prisma.klaim.count({ where: { ip, dibuatAt: { gte: new Date(Date.now() - 10 * 60e3) } } })) >= 3) {
    return { ok: false, alasan: 'terlalu_sering' as const };
  }
  const dari = new Date(Date.now() - 3 * 864e5);
  const target = await prisma.traktir.findFirst({
    where: { nama, jumlah: jml, dibuatAt: { gte: dari }, ...(userId ? { userId } : {}) },
    orderBy: { dibuatAt: 'desc' },
  });
  if (!target) return { ok: false, alasan: 'tidak_cocok' as const };
  if (await prisma.klaim.findFirst({ where: { traktirId: target.id } })) return { ok: false, alasan: 'sudah' as const };
  const info = await getInfo();
  const created = await prisma.klaim.create({
    data: { kode: (input.kode ?? '').slice(0, 16) || null, nama, ip: ip ?? null, userId: userId ?? null, traktirId: target.id, hadiah: { pesan: info.kopi_hadiah ?? 'Hadiah dari traktiran' } },
  });
  return { ok: true, id: created.id, hadiah: created.hadiah };
}

// aes_cek(p_kode): jumlah klaim terkonfirmasi untuk kode pemain (membuka Paket Pentraktir)
export async function klaimHitung(kode: string) {
  return prisma.klaim.count({ where: { kode: kode.toUpperCase() } });
}

// == Kopi / traktir (aes_kopi, aes_traktir, aes_hadiah_buat) ==

export async function kopiInfo() {
  const info = await getInfo();
  return { kopi_target: info.kopi_target, kopi_count: info.kopi_count, kopi_hadiah: info.kopi_hadiah };
}

export async function traktir(jumlah: number, nama?: string, ip?: string, userId?: string | null, pesan?: string) {
  const n = Math.max(1, Math.min(100, jumlah | 0));
  await prisma.traktir.create({ data: { jumlah: n, nama: nama?.slice(0, 40) ?? null, pesan: pesan?.slice(0, 500) ?? null, ip: ip ?? null, userId: userId ?? null } });
  const info = await prisma.info.upsert({ where: { id: 1 }, create: { id: 1 }, update: { kopiCount: { increment: n } } });
  return { ok: true, kopi_count: info.kopiCount };
}

// Daftar Para Pentraktir (dipakai halaman Pentraktir & kredit rapor)
export async function daftarTraktir() {
  const rows = await prisma.traktir.findMany({ orderBy: { dibuatAt: 'desc' }, take: 200, select: { nama: true, pesan: true, dibuatAt: true } });
  return rows.map((r) => ({ nama: r.nama, pesan: r.pesan, created_at: r.dibuatAt }));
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
  const now = new Date();
  const mulaiHari = new Date(now);
  mulaiHari.setHours(0, 0, 0, 0);
  const dari = (hari: number) => new Date(now.getTime() - hari * 864e5);
  const [
    pemain,
    baru7,
    baruHari,
    aktifHari,
    aktifKemarin,
    aktif7,
    bukaHari,
    buka7,
    menang7,
    traktir,
    traktir7,
    traktirRp,
    redeemPakai,
    refSah,
    klaimBaru,
    bugBaru,
    kodeAktif,
    ulasanMenunggu,
    statRows,
    dbMb,
  ] = await Promise.all([
    prisma.user.count(),
    prisma.user.count({ where: { createdAt: { gte: dari(7) } } }),
    prisma.user.count({ where: { createdAt: { gte: mulaiHari } } }),
    prisma.profile.count({ where: { updatedAt: { gte: mulaiHari } } }),
    prisma.profile.count({ where: { updatedAt: { gte: dari(1), lt: mulaiHari } } }),
    prisma.profile.count({ where: { updatedAt: { gte: dari(7) } } }),
    prisma.stat.aggregate({ _sum: { n: true }, where: { ev: 'buka', tgl: { gte: mulaiHari } } }),
    prisma.stat.aggregate({ _sum: { n: true }, where: { ev: 'buka', tgl: { gte: dari(7) } } }),
    prisma.stat.aggregate({ _sum: { n: true }, where: { ev: 'menang', tgl: { gte: dari(7) } } }),
    prisma.traktir.count(),
    prisma.traktir.count({ where: { dibuatAt: { gte: dari(7) } } }),
    prisma.traktir.aggregate({ _sum: { jumlah: true } }),
    prisma.redeemCode.aggregate({ _sum: { dipakai: true } }),
    prisma.referral.count({ where: { sah: true } }),
    prisma.klaim.count({ where: { dibuatAt: { gte: dari(1) } } }),
    prisma.bug.count({ where: { dibuatAt: { gte: dari(7) }, selesai: false } }),
    prisma.redeemCode.count({ where: { aktif: true } }),
    prisma.ulasan.count({ where: { tampil: false } }),
    prisma.stat.findMany({ orderBy: { n: 'desc' }, take: 20 }),
    prisma.$queryRaw<{ mb: number }[]>`SELECT pg_database_size(current_database()) / 1048576 AS mb`,
  ]);
  return {
    // bentuk ringkasan panel admin (kompatibel dengan referensi)
    pemain,
    baru_total: pemain,
    baru_7h: baru7,
    baru_hari_ini: baruHari,
    aktif_hari_ini: aktifHari,
    aktif_mulai: true,
    aktif_kemarin: aktifKemarin,
    akun: pemain,
    akun_7h: baru7,
    akun_aktif_7h: aktif7,
    buka_hari_ini: bukaHari._sum.n ?? 0,
    buka_7h: buka7._sum.n ?? 0,
    menang_7h: menang7._sum.n ?? 0,
    traktir,
    traktir_7h: traktir7,
    traktir_rp: traktirRp._sum.jumlah ?? 0,
    redeem_pakai: redeemPakai._sum.dipakai ?? 0,
    ref: refSah,
    klaim_baru: klaimBaru,
    klaim_hari_ini: klaimBaru,
    bug_baru: bugBaru,
    bug_7hari: bugBaru,
    ulasan_menunggu: ulasanMenunggu,
    kode_aktif: kodeAktif,
    level_populer: statRows.map((s) => ({ ev: s.ev, bab: s.bab, lv: s.lv, n: s.n })),
    db_mb: Math.round(Number(dbMb[0]?.mb ?? 0)),
  };
}

export function ensureAdmin(admin: { admin: boolean }) {
  if (!admin.admin) throw forbidden('Khusus admin');
}
