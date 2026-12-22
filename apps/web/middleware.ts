import { type NextRequest, NextResponse } from 'next/server';

// Game + halaman statis disimpan di public/game/ dan dijalankan di root domain.
// Katakanlah / → /game/index.html, /admin → /game/admin.html, dan seterusnya (rokok tanpa kehilangan path relatif aset).
const RULES: Record<string, string> = {
  '/': '/game/index.html',
  '/admin': '/game/admin.html',
  '/admin.html': '/game/admin.html',
  '/ketentuan.html': '/game/ketentuan.html',
  '/privasi.html': '/game/privasi.html',
};

const API_URL = process.env.API_URL || 'http://localhost:3001';

export function middleware(req: NextRequest) {
  // Production (Vercel): /api/* ditulis ulang ke project API lewat vercel.json,
  // jadi jangan proxy ke localhost. Lokal/e2e (VERCEL/VERCEL_URL belum diset) tetap memakai API_URL.
  if (process.env.VERCEL || process.env.VERCEL_URL) return NextResponse.next();
  // Dev tanpa Caddy: game memanggil /api relatif, proxied ke API di port lain.
  if (req.nextUrl.pathname.startsWith('/api/')) {
    const api = new URL(API_URL);
    const dst = new URL(req.url);
    dst.protocol = api.protocol;
    dst.host = api.host;
    return NextResponse.rewrite(dst);
  }
  const dst = RULES[req.nextUrl.pathname];
  if (!dst) return NextResponse.next();
  const url = req.nextUrl.clone();
  url.pathname = dst;
  return NextResponse.rewrite(url);
}

export const config = { matcher: ['/', '/admin', '/admin.html', '/ketentuan.html', '/privasi.html', '/api/:path*'] };
