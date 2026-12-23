import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import { z } from 'zod';
import { errorHandler, validate, wrap } from '../middleware/http.js';
import { requireAuth, type AuthedRequest } from '../middleware/auth.js';
import { cekKode, redeemKode } from '../services/redeem.service.js';
import { catatStat, kirimPapan, papan, getProfil, simpanProfil } from '../services/game.service.js';
import { daftarUlasan, laporUlasan, refHitung, refSah, tulisUlasan } from '../services/sosial.service.js';
import { ambilBab, daftarRilis, daftarTraktir, getInfo, hadiahBuat, klaimHitung, kopiInfo, klaimTraktir, laporBug, traktir } from '../services/content.service.js';
import { logAudit } from '../lib/audit.js';

export const gameRouter = Router();
const auth = (h: (req: any, res: any) => Promise<unknown>) =>
  wrap(async (req, res) => {
    requireAuth(req as AuthedRequest);
    return h(req, res);
  });

const writeLimiter = rateLimit({ windowMs: 60 * 1000, limit: 30, standardHeaders: 'draft-7', legacyHeaders: false });

// ===== Profil cloud (aes_profil) =====

gameRouter.get(
  '/profile',
  auth(async (req, res) => {
    const p = (req as AuthedRequest).auth!;
    const profil = await getProfil(p.sub);
    res.json({ profil });
  }),
);

gameRouter.put(
  '/profile',
  writeLimiter,
  validate(
    z.object({
      data: z.record(z.any()),
      nama: z.string().max(40).nullable().optional(),
      kode: z.string().max(16).nullable().optional(),
      bab_max: z.number().int().min(1).max(99).optional(),
      lv_max: z.number().int().min(0).max(999).optional(),
      skor: z.number().int().min(0).max(99999).optional(),
    }),
  ),
  auth(async (req, res) => {
    const p = (req as AuthedRequest).auth!;
    const b = req.body as { data: Record<string, unknown>; nama?: string | null; kode?: string | null; bab_max?: number; lv_max?: number; skor?: number };
    res.json(await simpanProfil(p.sub, b.data as never, b));
  }),
);

// ===== Redeem (aes_cek, aes_redeem) =====

gameRouter.post(
  '/redeem/cek',
  validate(z.object({ kode: z.string().min(3).max(16) })),
  wrap(async (req, res) => res.json(await cekKode((req.body as { kode: string }).kode))),
);

gameRouter.post(
  '/redeem',
  writeLimiter,
  validate(z.object({ kode: z.string().min(3).max(16) })),
  auth(async (req, res) => {
    const p = (req as AuthedRequest).auth!;
    const r = await redeemKode((req.body as { kode: string }).kode, p.sub);
    if (r.ok) await logAudit(p.sub, 'redeem', { kode: (req.body as { kode: string }).kode }, req.ip);
    res.status(r.ok ? 200 : 400).json(r);
  }),
);

// ===== Klaim traktiran (Edge Function aes-klaim) =====

gameRouter.post(
  '/klaim',
  writeLimiter,
  validate(z.object({ kode: z.string().min(3).max(16), nama: z.string().min(1).max(40), jumlah: z.number().int().min(1).max(1000) })),
  wrap(async (req, res) => {
    let userId: string | null = null;
    try {
      requireAuth(req as AuthedRequest);
      userId = (req as AuthedRequest).auth!.sub;
    } catch { /* klaim boleh anonim, sama seperti referensi */ }
    res.json(await klaimTraktir(req.body as { kode: string; nama: string; jumlah: number }, req.ip, userId));
  }),
);

// ===== Cek Paket Pentraktir (aes_cek): klaim terkonfirmasi untuk kode pemain =====
gameRouter.get('/klaim/cek/:kode', wrap(async (req, res) => res.json({ jumlah: await klaimHitung(String(req.params.kode)) })));

// ===== Hadiah (aes_hadiah_buat): kode hadiah dari traktiran yang mencapai target =====

gameRouter.post(
  '/hadiah',
  writeLimiter,
  validate(z.object({ kode: z.string().min(3).max(16) })),
  wrap(async (req, res) => res.json(await hadiahBuat((req.body as { kode: string }).kode))),
);

// ===== Daftar Para Pentraktir (halaman Pentraktir) =====

gameRouter.get('/traktir', wrap(async (_req, res) => res.json(await daftarTraktir())));

// ===== Bug (aes_bug) =====

gameRouter.post(
  '/bug',
  rateLimit({ windowMs: 60 * 1000, limit: 10 }),
  validate(z.object({ pesan: z.string().min(1).max(2000), kode: z.string().max(32).optional(), posisi: z.string().max(200).optional(), perangkat: z.string().max(300).optional() })),
  wrap(async (req, res) => {
    await laporBug(req.body as never, req.ip);
    res.json({ ok: true });
  }),
);

// ===== Statistik (aes_catat) =====

gameRouter.post(
  '/stat',
  validate(z.object({ p: z.array(z.object({ ev: z.string().max(64), bab: z.number().int(), lv: z.number().int(), n: z.number().int() })).max(60) })),
  wrap(async (req, res) => res.json(await catatStat((req.body as { p: never[] }).p as never))),
);

// ===== Papan peringkat (aes_papan, aes_papan_kirim) =====

gameRouter.get(
  '/papan',
  wrap(async (req, res) => res.json(await papan(String(req.query.urut ?? 'bintang'), req.query.minggu ? String(req.query.minggu) : undefined))),
);

gameRouter.post(
  '/papan',
  writeLimiter,
  validate(z.object({ nama: z.string().min(1).max(40), bintang: z.number().int().min(0).max(9999), lencana: z.number().int().min(0).max(99), lembur: z.number().int().min(0).max(9999), minggu: z.string().regex(/^\d{4}-\d{1,2}$/).optional() })),
  auth(async (req, res) => {
    const p = (req as AuthedRequest).auth!;
    res.json(await kirimPapan(p.sub, req.body as never));
  }),
);

// ===== Ulasan (aes_ulasan, aes_ulas, aes_lapor_ulasan) =====

gameRouter.get('/ulasan', wrap(async (_req, res) => res.json(await daftarUlasan())));

gameRouter.post(
  '/ulasan',
  writeLimiter,
  validate(z.object({ kode: z.string().max(16).optional(), nama: z.string().min(1).max(40), rating: z.number().int().min(1).max(5), isi: z.string().min(1).max(2000), pentraktir: z.boolean().optional() })),
  wrap(async (req, res) => {
    let userId: string | null = null;
    try {
      requireAuth(req as AuthedRequest);
      userId = (req as AuthedRequest).auth!.sub;
    } catch { /* ulasan boleh anonim dengan kode */ }
    res.json(await tulisUlasan({ ...(req.body as object), userId } as never));
  }),
);

gameRouter.post(
  '/ulasan/:id/lapor',
  validate(z.object({ kode: z.string().min(3).max(16) })),
  wrap(async (req, res) => res.json(await laporUlasan(Number(req.params.id), (req.body as { kode: string }).kode))),
);

// ===== Referral (aes_ref_hitung, aes_ref_sah) =====

gameRouter.get('/ref/:kode', wrap(async (req, res) => res.json(await refHitung(req.params.kode))));

gameRouter.post(
  '/ref/sah',
  writeLimiter,
  validate(z.object({ ref: z.string().min(3).max(16), kode_saya: z.string().min(3).max(16) })),
  auth(async (req, res) => {
    const b = req.body as { ref: string; kode_saya: string };
    res.json({ hasil: await refSah(b.ref, b.kode_saya) });
  }),
);

// ===== Rilis & info (aes_rilis, aes_info, aes_ambil_bab) =====

gameRouter.get('/rilis', wrap(async (_req, res) => res.json(await daftarRilis())));

gameRouter.get('/info', wrap(async (_req, res) => res.json(await getInfo())));

gameRouter.get(
  '/bab/:bab',
  wrap(async (req, res) => {
    const p = req.query.kode ? String(req.query.kode) : null;
    res.json(await ambilBab(Number(req.params.bab), p));
  }),
);

// ===== Kopi / traktir (aes_kopi, aes_traktir) =====

gameRouter.get('/kopi', wrap(async (_req, res) => res.json(await kopiInfo())));

gameRouter.post(
  '/kopi',
  writeLimiter,
  validate(z.object({ jumlah: z.number().int().min(1).max(100).optional(), nama: z.string().max(40).optional(), pesan: z.string().max(500).optional() })),
  wrap(async (req, res) => {
    let userId: string | null = null;
    try {
      requireAuth(req as AuthedRequest);
      userId = (req as AuthedRequest).auth!.sub;
    } catch { /* boleh anonim */ }
    const b = (req.body ?? {}) as { jumlah?: number; nama?: string; pesan?: string };
    res.json(await traktir(b.jumlah ?? 1, b.nama, req.ip, userId, b.pesan));
  }),
);

void errorHandler;
