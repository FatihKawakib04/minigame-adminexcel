import type { Prisma } from '@prisma/client';
import { prisma } from '../lib/prisma.js';

// aes_profil select/upsert (ambilCloud / simpanCloud)
export async function getProfil(userId: string) {
  const p = await prisma.profile.findUnique({ where: { userId } });
  if (!p) return null;
  return { data: p.data, kode: null as string | null, updated_at: p.updatedAt.toISOString() };
}

export async function simpanProfil(
  userId: string,
  data: Prisma.InputJsonValue,
  meta: { nama?: string | null; kode?: string | null; bab_max?: number; lv_max?: number; skor?: number },
) {
  const r = await prisma.profile.upsert({
    where: { userId },
    create: { userId, data, nama: meta.nama ?? null, babMax: meta.bab_max ?? 1, lvMax: meta.lv_max ?? 0, skor: meta.skor ?? 0 },
    update: { data, nama: meta.nama ?? undefined, babMax: meta.bab_max ?? undefined, lvMax: meta.lv_max ?? undefined, skor: meta.skor ?? undefined },
  });
  return { updated_at: r.updatedAt.toISOString() };
}

// aes_catat: batch upsert statistik event
export async function catatStat(entries: { ev: string; bab: number; lv: number; n: number }[]) {
  if (!entries.length) return { ok: true };
  // Satu baris per hari per event, supaya admin bisa melihat tren harian
  const tgl = new Date();
  tgl.setHours(0, 0, 0, 0);
  await prisma.$transaction(
    entries.slice(0, 60).map((e) =>
      prisma.stat.upsert({
        where: { ev_bab_lv_tgl: { ev: e.ev.slice(0, 64), bab: e.bab | 0, lv: e.lv | 0, tgl } },
        create: { ev: e.ev.slice(0, 64), bab: e.bab | 0, lv: e.lv | 0, n: Math.min(e.n | 0, 1000), tgl },
        update: { n: { increment: Math.max(0, Math.min(e.n | 0, 1000)) } },
      }),
    ),
  );
  return { ok: true };
}

// aes_papan_kirim: kirim skor ke papan minggu berjalan
export async function kirimPapan(
  userId: string,
  row: { nama: string; bintang: number; lencana: number; lembur: number; minggu?: string },
) {
  const { mingguISO } = await import('../lib/tokens.js');
  const minggu = row.minggu && /^\d{4}-\d{1,2}$/.test(row.minggu) ? row.minggu : mingguISO();
  const lama = await prisma.papanEntry.findUnique({ where: { userId_minggu: { userId, minggu } } });
  const data = {
    nama: row.nama.slice(0, 40),
    bintang: Math.max(0, row.bintang | 0, lama?.bintang ?? 0),
    lencana: Math.max(0, row.lencana | 0, lama?.lencana ?? 0),
    lembur: Math.max(0, row.lembur | 0) + (lama?.lembur ?? 0),
  };
  await prisma.papanEntry.upsert({
    where: { userId_minggu: { userId, minggu } },
    create: { ...data, minggu, userId },
    update: data,
  });
  return { ok: true, minggu };
}

// aes_papan: leaderboard
export async function papan(urut: string, minggu?: string) {
  const orderBy =
    urut === 'lembur' ? [{ lembur: 'desc' as const }] : urut === 'lencana' ? [{ lencana: 'desc' as const }, { bintang: 'desc' as const }] : [{ bintang: 'desc' as const }];
  return prisma.papanEntry.findMany({
    where: minggu ? { minggu, lembur: { gt: 0 } } : undefined,
    orderBy,
    take: 50,
    select: { nama: true, bintang: true, lencana: true, lembur: true, minggu: true },
  });
}
