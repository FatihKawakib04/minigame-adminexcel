import { Router } from 'express';
import { z } from 'zod';
import { validate, wrap } from '../middleware/http.js';
import { requireAdmin, type AuthedRequest } from '../middleware/auth.js';
import { prisma } from '../lib/prisma.js';
import { logAudit } from '../lib/audit.js';
import { adminRingkas, getInfo, kunciBab, updateInfo } from '../services/content.service.js';
import { randomKode } from '../lib/tokens.js';
import { refHitung } from '../services/sosial.service.js';

export const adminRouter = Router();

const admin = (h: (req: any, res: any, p: { sub: string }) => Promise<unknown>) =>
  wrap(async (req, res) => {
    const p = requireAdmin(req as AuthedRequest);
    return h(req, res, p);
  });

adminRouter.get('/ringkas', admin(async (_req, res) => res.json(await adminRingkas())));

// == Ulasan moderasi (aes_admin_ulasan, aes_admin_balas) ==

adminRouter.get(
  '/ulasan',
  admin(async (req, res) => {
    const semua = req.query.semua === '1';
    const limit = Math.min(1000, Math.max(1, +(req.query.limit ?? 200)));
    const offset = Math.max(0, +(req.query.offset ?? 0));
    const rows = await prisma.ulasan.findMany({
      where: semua ? {} : { tampil: false },
      orderBy: { updatedAt: 'desc' },
      skip: offset,
      take: limit,
    });
    res.json(rows);
  }),
);

adminRouter.patch(
  '/ulasan/:id',
  admin(async (req, res) => {
    const id = Number(req.params.id);
    const b = (req.body ?? {}) as { tampil?: boolean; balasan?: string | null };
    const row = await prisma.ulasan.update({
      where: { id },
      data: { tampil: b.tampil, balasan: b.balasan === undefined ? undefined : b.balasan },
    });
    await logAudit((req as AuthedRequest).auth!.sub, 'admin.ulasan', { id, tampil: row.tampil }, req.ip);
    res.json(row);
  }),
);

// == Kode redeem (aes_admin_buat_kode) ==

adminRouter.get(
  '/kode',
  admin(async (_req, res) => res.json(await prisma.redeemCode.findMany({ orderBy: { createdAt: 'desc' }, take: 200 }))),
);

adminRouter.post(
  '/kode',
  validate(
    z.object({
      hadiah: z.record(z.any()).optional(),
      maxUses: z.number().int().min(1).max(100000).optional(),
      jumlah: z.number().int().min(1).max(200).optional(),
      awalan: z.string().min(1).max(12).optional(),
      catatan: z.string().max(120).nullable().optional(),
      expiresAt: z.string().datetime().optional(),
    }),
  ),
  admin(async (req, res) => {
    const b = req.body as { hadiah?: object; maxUses?: number; jumlah?: number; awalan?: string; catatan?: string | null; expiresAt?: string };
    const jumlah = b.jumlah ?? 1;
    const awalan = (b.awalan ?? 'TRAKTIR').toUpperCase();
    const row = await prisma.redeemCode.createMany({
      data: Array.from({ length: jumlah }, () => ({
        kode: `${awalan}-${randomKode(8)}`,
        hadiah: b.hadiah ?? { paket: true },
        maxUses: b.maxUses ?? 1,
        catatan: b.catatan ?? null,
        expiresAt: b.expiresAt ? new Date(b.expiresAt) : null,
      })),
      skipDuplicates: true,
    });
    const rows = await prisma.redeemCode.findMany({
      where: { kode: { startsWith: awalan } },
      orderBy: { createdAt: 'desc' },
      take: jumlah,
    });
    await logAudit((req as AuthedRequest).auth!.sub, 'admin.kode.buat', { jumlah: rows.length, awalan }, req.ip);
    res.json(rows);
  }),
);

adminRouter.patch(
  '/kode/:id',
  admin(async (req, res) => {
    const row = await prisma.redeemCode.update({
      where: { id: req.params.id },
      data: { aktif: (req.body as { aktif?: boolean }).aktif },
    });
    res.json(row);
  }),
);

// == Rilis bab (aes_admin_unggah_bab, aes_kunci_bab) ==

adminRouter.get('/rilis', admin(async (_req, res) => res.json(await prisma.rilis.findMany({ orderBy: { bab: 'asc' } }))));

adminRouter.put(
  '/rilis/:bab',
  validate(
    z.object({
      judul: z.string().min(1).max(80),
      rilis_at: z.string().datetime(),
      awal_jam: z.number().int().min(0).max(23).default(6),
      konten: z.record(z.any()).nullable().optional(),
      terkunci: z.boolean().optional(),
    }),
  ),
  admin(async (req, res) => {
    const bab = Number(req.params.bab);
    const b = req.body as { judul: string; rilis_at: string; awal_jam: number; konten?: object | null; terkunci?: boolean };
    const row = await prisma.rilis.upsert({
      where: { bab },
      create: { bab, judul: b.judul, rilisAt: new Date(b.rilis_at), awalJam: b.awal_jam, konten: b.konten ?? undefined, terkunci: b.terkunci ?? false },
      update: { judul: b.judul, rilisAt: new Date(b.rilis_at), awalJam: b.awal_jam, konten: b.konten ?? undefined, terkunci: b.terkunci },
    });
    await logAudit((req as AuthedRequest).auth!.sub, 'admin.rilis', { bab }, req.ip);
    res.json(row);
  }),
);

adminRouter.post(
  '/rilis/:bab/kunci',
  validate(z.object({ versi: z.number().int().min(1).optional(), terkunci: z.boolean().default(true) })),
  admin(async (req, res) => {
    const b = req.body as { versi?: number; terkunci: boolean };
    res.json(await kunciBab(Number(req.params.bab), b.versi, b.terkunci));
  }),
);

// == Bug & klaim & traktir & pemain ==

adminRouter.get(
  '/bug',
  admin(async (_req, res) => res.json(await prisma.bug.findMany({ orderBy: { dibuatAt: 'desc' }, take: 200 }))),
);

adminRouter.patch(
  '/bug/:id',
  admin(async (req, res) => {
    const row = await prisma.bug.update({ where: { id: Number(req.params.id) }, data: { selesai: (req.body as { selesai?: boolean }).selesai } });
    await logAudit((req as AuthedRequest).auth!.sub, 'admin.bug.selesai', { id: row.id, selesai: row.selesai }, req.ip);
    res.json(row);
  }),
);

adminRouter.delete(
  '/bug/:id',
  admin(async (req, res) => {
    await prisma.bug.delete({ where: { id: Number(req.params.id) } });
    res.status(204).end();
  }),
);

adminRouter.get(
  '/klaim',
  admin(async (_req, res) => res.json(await prisma.klaim.findMany({ orderBy: { dibuatAt: 'desc' }, take: 200 }))),
);

adminRouter.get(
  '/traktir',
  admin(async (_req, res) =>
    res.json(
      await prisma.traktir.findMany({
        orderBy: { dibuatAt: 'desc' },
        take: 200,
        include: { user: { select: { kode: true, nama: true } } },
      }),
    ),
  ),
);

adminRouter.patch(
  '/traktir/:id',
  admin(async (req, res) => {
    const row = await prisma.traktir.update({ where: { id: req.params.id }, data: { tampil: (req.body as { tampil?: boolean }).tampil } });
    await logAudit((req as AuthedRequest).auth!.sub, 'admin.traktir.tampil', { id: row.id, tampil: row.tampil }, req.ip);
    res.json(row);
  }),
);

adminRouter.delete(
  '/traktir/:id',
  admin(async (req, res) => {
    await prisma.traktir.delete({ where: { id: req.params.id } });
    await logAudit((req as AuthedRequest).auth!.sub, 'admin.traktir.hapus', { id: req.params.id }, req.ip);
    res.status(204).end();
  }),
);

adminRouter.get(
  '/pemain',
  admin(async (req, res) => {
    const q = req.query.q ? String(req.query.q) : undefined;
    res.json(
      await prisma.user.findMany({
        where: q ? { OR: [{ email: { contains: q, mode: 'insensitive' } }, { kode: { contains: q.toUpperCase() } }] } : undefined,
        select: { id: true, email: true, nama: true, kode: true, isAdmin: true, createdAt: true },
        orderBy: { createdAt: 'desc' },
        take: 200,
      }),
    );
  }),
);

// == Statistik level (analisis) ==

adminRouter.get(
  '/stat',
  admin(async (req, res) => {
    const from = req.query.from ? new Date(String(req.query.from) + 'T00:00:00') : undefined;
    const limit = Math.min(5000, Math.max(1, +(req.query.limit ?? 500)));
    const offset = Math.max(0, +(req.query.offset ?? 0));
    res.json(
      await prisma.stat.findMany({
        where: from ? { tgl: { gte: from } } : {},
        orderBy: { id: 'asc' },
        skip: offset,
        take: limit,
      }),
    );
  }),
);

// == Ajak teman / referral (aes_admin_ref) ==

adminRouter.get(
  '/ref',
  admin(async (_req, res) => {
    const mulaiHari = new Date();
    mulaiHari.setHours(0, 0, 0, 0);
    const dari = (hari: number) => new Date(Date.now() - hari * 864e5);
    const baris = await prisma.referral.findMany({
      where: { sah: true },
      orderBy: { dibuatAt: 'desc' },
      take: 2000,
      select: {
        pemilikId: true,
        pemilik: { select: { nama: true, kode: true } },
        pemakai: { select: { nama: true, kode: true, profil: { select: { babMax: true, lvMax: true } } } },
        dibuatAt: true,
      },
    });
    const pengajak = new Map<string, { nama: string | null; kode: string; jumlah: number; terakhir: string }>();
    baris.forEach((r) => {
      const e = pengajak.get(r.pemilikId) ?? { nama: r.pemilik.nama, kode: r.pemilik.kode, jumlah: 0, terakhir: '' };
      e.jumlah += 1;
      e.terakhir = r.dibuatAt.toISOString();
      pengajak.set(r.pemilikId, e);
    });
    const harian = Array.from({ length: 14 }, (_, i) => {
      const d = new Date();
      d.setHours(0, 0, 0, 0);
      d.setDate(d.getDate() - (13 - i));
      return { tgl: d.toISOString().slice(0, 10), sah: 0 };
    });
    baris.filter((r) => r.dibuatAt >= dari(14)).forEach((r) => {
      const d = harian.find((x) => x.tgl === r.dibuatAt.toISOString().slice(0, 10));
      if (d) d.sah += 1;
    });
    res.json({
      total: baris.length,
      tujuh: baris.filter((r) => r.dibuatAt >= dari(7)).length,
      hari_ini: baris.filter((r) => r.dibuatAt >= mulaiHari).length,
      perekrut: pengajak.size,
      sah30: baris.filter((r) => r.dibuatAt >= dari(30)).length,
      harian,
      top: [...pengajak.values()].sort((a, b) => b.jumlah - a.jumlah).slice(0, 10),
      terbaru: baris.slice(0, 20).map((r) => ({
        waktu: r.dibuatAt.toISOString(),
        teman: r.pemakai.nama,
        perekrut: r.pemilik.nama ?? r.pemilik.kode,
        bab_max: r.pemakai.profil?.babMax ?? 0,
        lv_max: r.pemakai.profil?.lvMax ?? 0,
      })),
    });
  }),
);

adminRouter.get('/ref/:kode', admin(async (req, res) => res.json(await refHitung(req.params.kode))));

// == Pengumuman & kopi (aes_info) ==

adminRouter.get('/info', admin(async (_req, res) => res.json(await getInfo())));

adminRouter.patch(
  '/info',
  validate(
    z.object({
      pengumuman: z.string().max(2000).nullable().optional(),
      pengumuman_aktif: z.boolean().optional(),
      kopi_target: z.number().int().min(0).max(100000).optional(),
      kopi_hadiah: z.string().max(200).nullable().optional(),
    }),
  ),
  admin(async (req, res) => {
    const row = await updateInfo(req.body as never);
    await logAudit((req as AuthedRequest).auth!.sub, 'admin.info', req.body, req.ip);
    res.json(row);
  }),
);
