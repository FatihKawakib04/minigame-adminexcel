import crypto from 'node:crypto';
import jwt from 'jsonwebtoken';
import { env } from '../config.js';

export const ACCESS_TTL = '15m';
export const REFRESH_TTL_MS = 30 * 24 * 3600 * 1000;

export interface AccessPayload {
  sub: string;
  email: string;
  admin: boolean;
}

export function signAccess(p: AccessPayload): string {
  return jwt.sign(p, env.JWT_ACCESS_SECRET, { expiresIn: ACCESS_TTL });
}

export function verifyAccess(token: string): AccessPayload {
  return jwt.verify(token, env.JWT_ACCESS_SECRET) as AccessPayload;
}

export function newRefreshToken(): { raw: string; hash: string; expiresAt: Date } {
  const raw = crypto.randomBytes(48).toString('base64url');
  return { raw, hash: sha256(raw), expiresAt: new Date(Date.now() + REFRESH_TTL_MS) };
}

export function sha256(t: string): string {
  return crypto.createHash('sha256').update(t).digest('hex');
}

// Kode referral/redeem: 8 karakter mudah dibaca (tanpa 0/O/1/I)
const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
export function randomKode(len = 8): string {
  const b = crypto.randomBytes(len);
  return [...b].map((x) => ALPHABET[x % ALPHABET.length]).join('');
}

// "2026-50" — format minggu ISO yang dipakai papan peringkat referensi
export function mingguISO(d = new Date()): string {
  const date = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
  const day = date.getUTCDay() || 7;
  date.setUTCDate(date.getUTCDate() + 4 - day);
  const yearStart = new Date(Date.UTC(date.getUTCFullYear(), 0, 1));
  const week = Math.ceil(((date.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
  return `${date.getUTCFullYear()}-${week}`;
}
