import { Router } from 'express';
import { z } from 'zod';
import { validate, wrap } from '../middleware/http.js';
import { requireAdmin, type AuthedRequest } from '../middleware/auth.js';
import { prisma } from '../lib/prisma.js';
import { logAudit } from '../lib/audit.js';
import { adminRingkas, kunciBab, updateInfo } from '../services/content.service.js';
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
    const rows = await prisma.ulasan.findMany({
      where: semua ? {} : { tampil: false },
      orderBy: { updatedAt: 'desc' },
      take: 200,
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
  validate(z.object({ hadiah: z.record(z.any()), maxUses: z.number().int().min(1).max(100000).default(100), expiresAt: z.string().datetime().optional() })),
  admin(async (req, res) => {
    const b = req.body as { hadiah: object; maxUses: number; expiresAt?: string };
    const row = await prisma.redeemCode.create({
      data: { kode: randomKode(), hadiah: b.hadiah, maxUses: b.maxUses, expiresAt: b.expiresAt ? new Date(b.expiresAt) : null },
    });
    await logAudit((req as AuthedRequest).auth!.sub, 'admin.kode.buat', { kode: row.kode }, req.ip);
    res.json(row);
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

adminRouter.get(
  '/klaim',
  admin(async (_req, res) => res.json(await prisma.klaim.findMany({ orderBy: { dibuatAt: 'desc' }, take: 200 }))),
);

adminRouter.get(
  '/traktir',
  admin(async (_req, res) => res.json(await prisma.traktir.findMany({ orderBy: { dibuatAt: 'desc' }, take: 200 }))),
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
  admin(async (_req, res) => res.json(await prisma.stat.findMany({ orderBy: { n: 'desc' }, take: 500 }))),
);

// == Ajak teman / referral (aes_admin_ref) ==

adminRouter.get(
  '/ref',
  admin(async (_req, res) => {
    const rows = await prisma.referral.findMany({ orderBy: { dibuatAt: 'desc' }, take: 200, include: { pemakai: { select: { email: true, nama: true } } } });
    res.json(rows);
  }),
);

adminRouter.get('/ref/:kode', admin(async (req, res) => res.json(await refHitung(req.params.kode))));

// == Pengumuman & kopi (aes_info) ==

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
