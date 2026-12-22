import type { Request } from 'express';
import { env } from '../config.js';
import { verifyAccess, type AccessPayload } from '../lib/tokens.js';
import { forbidden, unauthorized } from '../lib/errors.js';

export interface AuthedRequest extends Request {
  auth?: AccessPayload;
}

export function readBearer(req: Request): string | null {
  const h = req.headers.authorization;
  return h && h.startsWith('Bearer ') ? h.slice(7) : null;
}

export function requireAuth(req: AuthedRequest): AccessPayload {
  const token = readBearer(req);
  if (!token) throw unauthorized();
  try {
    const payload = verifyAccess(token);
    req.auth = payload;
    return payload;
  } catch {
    throw unauthorized('Sesi tidak valid, login lagi ya');
  }
}

export function requireAdmin(req: AuthedRequest): AccessPayload {
  const p = requireAuth(req);
  if (!p.admin && !env.isAdminEmail(p.email)) throw forbidden('Khusus admin');
  return p;
}
