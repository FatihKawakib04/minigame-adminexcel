import { prisma } from '../lib/prisma.js';
import { logger } from '../lib/logger.js';

export async function logAudit(userId: string | null | undefined, aksi: string, meta?: unknown, ip?: string) {
  try {
    await prisma.auditLog.create({ data: { userId: userId ?? null, aksi, meta: (meta as object) ?? undefined, ip: ip ?? null } });
  } catch (e) {
    logger.warn({ err: e }, 'audit log gagal');
  }
}
