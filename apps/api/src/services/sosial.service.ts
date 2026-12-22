import { prisma } from '../lib/prisma.js';
import { badRequest, notFound } from '../lib/errors.js';
// aes_ulas
export async function tulisUlasan(input: {
  userId?: string | null;
  kode?: string | null;
  nama: string;
  rating: number;
  isi: string;
  pentraktir?: boolean;
}) {
  if (input.rating < 1 || input.rating > 5) throw badRequest('Rating 1–5');
  if (input.isi.length > 2000) throw badRequest('Ulasan maksimal 2000 karakter');
  return prisma.ulasan.create({
    data: {
      userId: input.userId ?? null,
      kode: input.kode?.slice(0, 16) ?? null,
      nama: input.nama.slice(0, 40),
      rating: input.rating | 0,
      isi: input.isi,
      pentraktir: !!input.pentraktir,
    },
    select: { id: true, tampil: true },
  });
}

// aes_lapor_ulasan
export async function laporUlasan(id: number, kode: string) {
  const row = await prisma.ulasan.findUnique({ where: { id } });
  if (!row) throw notFound('Ulasan tidak ditemukan');
  return prisma.ulasan.update({ where: { id }, data: { laporan: { increment: 1 } } }).then(() => ({ ok: true, kode: kode.slice(0, 16) }));
}

// aes_ulasan (public list)
export async function daftarUlasan() {
  const rows = await prisma.ulasan.findMany({
    where: { tampil: true },
    orderBy: { updatedAt: 'desc' },
    take: 200,
    select: { id: true, nama: true, rating: true, isi: true, pentraktir: true, updatedAt: true, balasan: true },
  });
  return rows.map((r) => ({ ...r, updated_at: r.updatedAt.toISOString() }));
}

// aes_ref_hitung: jumlah undangan dari sebuah kode
export async function refHitung(kode: string) {
  const user = await prisma.user.findUnique({ where: { kode: kode.toUpperCase() }, select: { id: true, nama: true } });
  if (!user) return { ada: false, jumlah: 0, sah: 0 };
  const [jumlah, sah] = await Promise.all([
    prisma.referral.count({ where: { pemilikId: user.id } }),
    prisma.referral.count({ where: { pemilikId: user.id, sah: true } }),
  ]);
  return { ada: true, jumlah, sah, nama: user.nama };
}

// aes_ref_sah: tandai referral sah (dipanggil pemain yang diajak, sekali saja)
export async function refSah(refKode: string, kodeSaya: string) {
  if (refKode === kodeSaya) return 'tidak_valid';
  const pemilik = await prisma.user.findUnique({ where: { kode: refKode.toUpperCase() } });
  if (!pemilik) return 'tidak_valid';
  const saya = await prisma.user.findUnique({ where: { kode: kodeSaya.toUpperCase() } });
  if (!saya) return 'tidak_valid';
  const sudah = await prisma.referral.findUnique({ where: { pemakaiId: saya.id } });
  if (sudah) return 'sudah';
  await prisma.referral.create({ data: { pemilikKode: pemilik.kode, pemilikId: pemilik.id, pemakaiId: saya.id, sah: true } });
  return 'sah';
}
