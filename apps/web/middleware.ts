import { type NextRequest, NextResponse } from 'next/server';

// Backward-compatible rewrites for legacy URLs (OAuth consent, GSC sitemap, static assets).
// Core routes (/, /admin, /ketentuan, /privasi) are served directly by Next.js App Router.
const RULES: Record<string, string> = {
  '/': '/game/index.html',
  '/admin.html': '/admin',
  '/ketentuan.html': '/ketentuan',
  '/privasi.html': '/privasi',
  '/online.js': '/game/online.js',
  '/manifest.json': '/manifest.webmanifest',
  '/sw.js': '/game/sw.js',
};

const API_URL = process.env.API_URL || 'http://localhost:3001';

function buildEnforcingCsp(nonce: string): string {
  return [
    "default-src 'self'",
    "img-src 'self' data:",
    "font-src 'self' https://fonts.gstatic.com https://fonts.googleapis.com",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic' https://accounts.google.com https://apis.google.com https://www.googletagmanager.com`,
    "connect-src 'self' https://accounts.google.com https://apis.google.com",
    'frame-src https://accounts.google.com',
    "manifest-src 'self'",
    "worker-src 'self'",
  ].join('; ');
}

// shortcut: the original single-file game uses inline scripts/styles, so "/" gets 'unsafe-inline' instead of a nonce; move to hashes if the engine is ever split.
function buildGameCsp(): string {
  return [
    "default-src 'self'",
    "img-src 'self' data: blob:",
    "font-src 'self' https://fonts.gstatic.com https://fonts.googleapis.com",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "script-src 'self' 'unsafe-inline' https://accounts.google.com https://apis.google.com",
    "connect-src 'self' https://accounts.google.com https://apis.google.com",
    'frame-src https://accounts.google.com',
    "manifest-src 'self'",
    "worker-src 'self'",
    "media-src 'self' data: blob:",
  ].join('; ');
}

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const isVercel = Boolean(process.env.VERCEL || process.env.VERCEL_URL);

  // Dev without Caddy: proxy /api/* to API container/port.
  // Production (Vercel): /api/* is rewritten by vercel.json.
  if (pathname.startsWith('/api/')) {
    if (isVercel) return NextResponse.next();
    const api = new URL(API_URL);
    const dst = new URL(req.url);
    dst.protocol = api.protocol;
    dst.host = api.host;
    return NextResponse.rewrite(dst);
  }

  if (pathname.startsWith('/assets/')) {
    const url = req.nextUrl.clone();
    url.pathname = `/game${pathname}`;
    return NextResponse.rewrite(url);
  }

  const nonce = Buffer.from(crypto.randomUUID()).toString('base64');
  const csp = pathname === '/' ? buildGameCsp() : buildEnforcingCsp(nonce);
  const reqHeaders = new Headers(req.headers);
  reqHeaders.set('x-nonce', nonce);
  reqHeaders.set('Content-Security-Policy', csp);

  const dst = RULES[pathname];
  const res = dst
    ? NextResponse.rewrite(
        (() => {
          const url = req.nextUrl.clone();
          url.pathname = dst;
          return url;
        })(),
        { request: { headers: reqHeaders } },
      )
    : NextResponse.next({ request: { headers: reqHeaders } });

  if (
    !pathname.startsWith('/assets/') &&
    !pathname.endsWith('.js') &&
    !pathname.endsWith('.json') &&
    !pathname.endsWith('.webmanifest')
  ) {
    res.headers.set('Content-Security-Policy', csp);
  }

  return res;
}

export const config = {
  matcher: [
    '/',
    '/admin',
    '/admin.html',
    '/ketentuan',
    '/ketentuan.html',
    '/privasi',
    '/privasi.html',
    '/online.js',
    '/manifest.json',
    '/sw.js',
    '/assets/:path*',
    '/api/:path*',
  ],
};
