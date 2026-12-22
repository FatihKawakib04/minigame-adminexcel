// Naikkan VERSION setiap rilis supaya pemain mendapat versi terbaru.
const VERSION = 'aes-v61';
const SHELL = ['./', 'index.html', 'manifest.json', 'assets/icon-192.png', 'assets/icon-512.png', 'assets/icon-180.png', 'online.js', 'assets/game-lain/second-account.jpg', 'assets/game-lain/last-seen.jpg', 'assets/game-lain/warkop.jpg', 'assets/game-lain/jangan-typo.jpg', 'assets/game-lain/marbot-mekkah.jpg', 'assets/game-lain/gundu-kapur.jpg'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL))); self.skipWaiting(); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== VERSION).map((k) => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return; // Supabase & font: lewat jaringan biasa
  e.respondWith(fetch(e.request).then((r) => { const c = r.clone(); caches.open(VERSION).then((x) => x.put(e.request, c)); return r; }).catch(() => caches.match(e.request).then((r) => r || caches.match('index.html'))));
});
