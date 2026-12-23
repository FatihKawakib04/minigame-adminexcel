import { type NextRequest, NextResponse } from 'next/server';

// Game + halaman statis disimpan di public/game/ dan dijalankan di root domain.
// Katakanlah / → /game/index.html, /admin → /game/admin.html, dan seterusnya (rokok tanpa kehilangan path relatif aset).
const RULES: Record<string, string> = {
  '/': '/game/index.html',
  '/admin': '/game/admin.html',
  '/admin.html': '/game/admin.html',
  '/ketentuan.html': '/game/ketentuan.html',
  '/privasi.html': '/game/privasi.html',
  '/online.js': '/game/online.js',
  '/manifest.json': '/game/manifest.json',
  '/sw.js': '/game/sw.js',
};

const API_URL = process.env.API_URL || 'http://localhost:3001';

export function middleware(req: NextRequest) {
  const isVercel = Boolean(process.env.VERCEL || process.env.VERCEL_URL);
  // Dev tanpa Caddy: game memanggil /api relatif, proxied ke API di port lain.
  // Production (Vercel): /api/* ditulis ulang ke project API lewat vercel.json,
  // jadi hanya skip proxy /api/* saat Vercel; RULES statis tetap harus jalan.
  if (req.nextUrl.pathname.startsWith('/api/')) {
    if (isVercel) return NextResponse.next();
    const api = new URL(API_URL);
    const dst = new URL(req.url);
    dst.protocol = api.protocol;
    dst.host = api.host;
    return NextResponse.rewrite(dst);
  }
  if (req.nextUrl.pathname.startsWith('/assets/')) {
    const url = req.nextUrl.clone();
    url.pathname = `/game${req.nextUrl.pathname}`;
    return NextResponse.rewrite(url);
  }
  const dst = RULES[req.nextUrl.pathname];
  if (!dst) return NextResponse.next();
  const url = req.nextUrl.clone();
  url.pathname = dst;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: [
    '/',
    '/admin',
    '/admin.html',
    '/ketentuan.html',
    '/privasi.html',
    '/online.js',
    '/manifest.json',
    '/sw.js',
    '/assets/:path*',
    '/api/:path*',
  ],
};
