import { prisma } from '../lib/prisma.js';
import { notFound } from '../lib/errors.js';

// aes_cek: cek apakah kode redeem valid (tanpa consume)
export async function cekKode(kode: string) {
  const row = await prisma.redeemCode.findUnique({ where: { kode: kode.toUpperCase() } });
  const aktif = !!row && row.aktif && (row.expiresAt === null || row.expiresAt > new Date()) && row.dipakai < row.maxUses;
  return { valid: aktif, hadiah: aktif ? row!.hadiah : null };
}

// aes_redeem: consume kode untuk satu pemain (transaksional)
export async function redeemKode(kode: string, userId: string) {
  return prisma.$transaction(async (tx) => {
    const row = await tx.redeemCode.findUnique({ where: { kode: kode.toUpperCase() } });
    if (!row || !row.aktif) return { ok: false, message: 'Kode tidak ditemukan atau sudah tidak aktif' };
    if (row.expiresAt && row.expiresAt <= new Date()) return { ok: false, message: 'Kode sudah kedaluwarsa' };
    if (row.dipakai >= row.maxUses) return { ok: false, message: 'Kuota kode sudah habis' };
    const sudah = await tx.redeemUse.findUnique({ where: { kodeId_userId: { kodeId: row.id, userId } } });
    if (sudah) return { ok: false, message: 'Kode sudah pernah kamu pakai' };
    await tx.redeemUse.create({ data: { kodeId: row.id, userId } });
    await tx.redeemCode.update({ where: { id: row.id }, data: { dipakai: { increment: 1 } } });
    return { ok: true, hadiah: row.hadiah };
  });
}

// aes_hapus_akun: hapus semua data pemain
export async function hapusAkun(userId: string) {
  await prisma.user.delete({ where: { id: userId } }); // cascade semua relasi
}
