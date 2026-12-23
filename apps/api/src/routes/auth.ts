import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import { z } from 'zod';
import { env } from '../config.js';
import { errorHandler, validate, wrap } from '../middleware/http.js';
import { requireAuth, type AuthedRequest } from '../middleware/auth.js';
import {
  issueSession, publicUser, revokeRefresh, rotateRefresh, upsertUserFromGoogle, verifyGoogleIdToken,
} from '../services/auth.service.js';
import { hapusAkun } from '../services/redeem.service.js';
import { prisma } from '../lib/prisma.js';
import { logAudit } from '../lib/audit.js';

export const authRouter = Router();

const loginLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 20, standardHeaders: 'draft-7', legacyHeaders: false });

authRouter.get('/config', (_req, res) => {
  res.json({ googleClientId: env.GOOGLE_CLIENT_ID, gameUrl: env.PUBLIC_GAME_URL });
});

// POST /api/auth/google — mirrors Supabase signInWithIdToken
authRouter.post(
  '/google',
  loginLimiter,
  validate(z.object({ credential: z.string().min(20) })),
  wrap(async (req, res) => {
    const id = await verifyGoogleIdToken((req.body as { credential: string }).credential);
    const user = await upsertUserFromGoogle(id);
    const accessToken = await issueSession(user, res, req.ip);
    await logAudit(user.id, 'login.google', { email: user.email }, req.ip);
    res.json({ accessToken, user: publicUser(user) });
  }),
);

// POST /api/auth/refresh — rotate refresh cookie
authRouter.post(
  '/refresh',
  wrap(async (req, res) => {
    const raw = (req as AuthedRequest).cookies?.aes_rt;
    const accessToken = await rotateRefresh(raw ?? '', res, req.ip);
    res.json({ accessToken });
  }),
);

// POST /api/auth/logout
authRouter.post(
  '/logout',
  wrap(async (req, res) => {
    await revokeRefresh((req as AuthedRequest).cookies?.aes_rt);
    res.clearCookie('aes_rt', { path: '/api/auth' });
    res.json({ ok: true });
  }),
);

// GET /api/auth/me
authRouter.get(
  '/me',
  wrap(async (req, res) => {
    const raw = (req as AuthedRequest).cookies?.aes_rt;
    const bearer = req.headers.authorization;
    if (bearer?.startsWith('Bearer ')) {
      const p = requireAuth(req as AuthedRequest);
      const user = await prisma.user.findUnique({ where: { id: p.sub } });
      if (!user) return res.status(401).json({ error: 'UNAUTHORIZED', user: null });
      return res.json({ user: publicUser(user) });
    }
    if (!raw) return res.json({ user: null });
    const accessToken = await rotateRefresh(raw, res, req.ip);
    const decoded = JSON.parse(Buffer.from(accessToken.split('.')[1]!, 'base64url').toString()) as { sub: string };
    const user = await prisma.user.findUnique({ where: { id: decoded.sub } });
    res.json({ user: user ? publicUser(user) : null });
  }),
);

// DELETE /api/account — aes_hapus_akun
authRouter.delete(
  '/account',
  wrap(async (req, res) => {
    const p = requireAuth(req as AuthedRequest);
    await hapusAkun(p.sub);
    await revokeRefresh((req as AuthedRequest).cookies?.aes_rt);
    res.clearCookie('aes_rt', { path: '/api/auth' });
    res.json({ ok: true });
  }),
);

void errorHandler;
