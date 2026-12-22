import { type NextRequest, type NextResponse } from 'next/server';

// Game + halaman statis disimpan di public/game/ dan dijalankan di root domain.
// Katakanlah / → /game/index.html, /admin → /game/admin.html, dan seterusnya (rokok tanpa kehilangan path relatif aset).
const RULES: Record<string, string> = {
  '/': '/game/index.html',
  '/admin': '/game/admin.html',
  '/admin.html': '/game/admin.html',
  '/ketentuan.html': '/game/ketentuan.html',
  '/privasi.html': '/game/privasi.html',
};

export function middleware(req: NextRequest) {
  const dst = RULES[req.nextUrl.pathname];
  if (!dst) return NextResponse.next();
  const url = req.nextUrl.clone();
  url.pathname = dst;
  return NextResponse.rewrite(url);
}

export const config = { matcher: ['/', '/admin', '/admin.html', '/ketentuan.html', '/privasi.html'] };
