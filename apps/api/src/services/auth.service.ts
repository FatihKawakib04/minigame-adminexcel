import { OAuth2Client } from 'google-auth-library';
import { env } from '../config.js';
import { prisma } from '../lib/prisma.js';
import { badRequest } from '../lib/errors.js';
import { newRefreshToken, randomKode, sha256, signAccess } from '../lib/tokens.js';
import type { Response } from 'express';

const oauth = new OAuth2Client();

export interface GoogleIdentity {
  sub: string;
  email: string;
  name?: string;
  picture?: string;
}

export async function verifyGoogleIdToken(credential: string): Promise<GoogleIdentity> {
  if (!env.GOOGLE_CLIENT_ID) throw badRequest('Google OAuth belum dikonfigurasi di server');
  const ticket = await oauth.verifyIdToken({ idToken: credential, audience: env.GOOGLE_CLIENT_ID });
  const p = ticket.getPayload();
  if (!p?.sub || !p.email) throw badRequest('Token Google tidak valid');
  return { sub: p.sub, email: p.email, name: p.name ?? undefined, picture: p.picture ?? undefined };
}

export async function upsertUserFromGoogle(id: GoogleIdentity) {
  const isAdmin = env.isAdminEmail(id.email);
  let user = await prisma.user.findFirst({ where: { OR: [{ googleSub: id.sub }, { email: id.email }] } });
  if (!user) {
    user = await prisma.user.create({
      data: {
        email: id.email,
        googleSub: id.sub,
        nama: id.name?.slice(0, 40) ?? null,
        avatar: id.picture ?? null,
        isAdmin,
        kode: randomKode(),
      },
    });
  } else if (user.googleSub !== id.sub || user.isAdmin !== isAdmin || user.email !== id.email) {
    user = await prisma.user.update({
      where: { id: user.id },
      data: { googleSub: id.sub, nama: id.name?.slice(0, 40) ?? user.nama, avatar: id.picture ?? user.avatar, isAdmin },
    });
  }
  return user;
}

export async function issueSession(user: { id: string; email: string; isAdmin: boolean }, res: Response, ip?: string) {
  const { raw, hash, expiresAt } = newRefreshToken();
  await prisma.refreshToken.create({ data: { tokenHash: hash, userId: user.id, expiresAt, ip: ip ?? null } });
  res.cookie('aes_rt', raw, {
    httpOnly: true,
    sameSite: 'lax',
    secure: env.COOKIE_SECURE,
    path: '/api/auth',
    maxAge: 30 * 24 * 3600 * 1000,
  });
  return signAccess({ sub: user.id, email: user.email, admin: user.isAdmin || env.isAdminEmail(user.email) });
}

export async function rotateRefresh(raw: string, res: Response, ip?: string) {
  const row = await prisma.refreshToken.findUnique({ where: { tokenHash: sha256(raw) }, include: { user: true } });
  if (!row || row.revokedAt || row.expiresAt < new Date()) throw badRequest('Sesi berakhir, login lagi');
  // rotasi: cabut yang lama, terbitkan baru (deteksi replay sederhana)
  await prisma.refreshToken.update({ where: { id: row.id }, data: { revokedAt: new Date() } });
  return issueSession(row.user, res, ip);
}

export async function revokeRefresh(raw: string | undefined) {
  if (!raw) return;
  await prisma.refreshToken.updateMany({ where: { tokenHash: sha256(raw), revokedAt: null }, data: { revokedAt: new Date() } });
}

export const publicUser = (u: {
  id: string; email: string; nama: string | null; avatar: string | null; kode: string; isAdmin: boolean;
}) => ({ id: u.id, email: u.email, nama: u.nama, avatar: u.avatar, kode: u.kode, admin: u.isAdmin });
