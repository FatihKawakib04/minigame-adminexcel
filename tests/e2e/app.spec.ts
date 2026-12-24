import { expect, test } from '@playwright/test';

test.describe('Admin Excel Simulator E2E', () => {
  test('home loads game, initializes AES shim, serves assets, and fetches same-origin API data', async ({ page }) => {
    const pageErrors: string[] = [];
    const badResponses: string[] = [];

    page.on('pageerror', (err) => pageErrors.push(err.message));
    page.on('response', (res) => {
      const url = new URL(res.url());
      if (
        (url.pathname.startsWith('/api/') ||
          url.pathname.startsWith('/game/') ||
          url.pathname.startsWith('/assets/') ||
          ['/online.js', '/manifest.json', '/sw.js'].includes(url.pathname)) &&
        res.status() >= 400 &&
        // Unauthenticated visitors call POST /api/auth/refresh on boot with no aes_rt cookie.
        !(url.pathname === '/api/auth/refresh' && (res.status() === 400 || res.status() === 401))
      ) {
        badResponses.push(`${res.status()} ${url.pathname}`);
      }
    });

    const res = await page.goto('/', { waitUntil: 'domcontentloaded' });
    expect(res?.status()).toBe(200);
    await expect(page).toHaveTitle(/Admin Excel Simulator/i);

    await page.waitForFunction(() => typeof (window as unknown as { AES?: unknown }).AES === 'object');

    const assetStatuses = await page.evaluate(async () => {
      const paths = ['/online.js', '/manifest.json', '/sw.js', '/assets/icon-192.png', '/robots.txt', '/sitemap.xml'];
      return Promise.all(
        paths.map(async (p) => {
          const r = await fetch(p);
          const text = p === '/sitemap.xml' ? await r.text() : '';
          return { path: p, status: r.status, text };
        }),
      );
    });
    for (const a of assetStatuses) {
      expect(a.status, `asset ${a.path}`).toBe(200);
      if (a.path === '/sitemap.xml') {
        expect(a.text).toContain('https://adminexcel.tih.biz.id/');
      }
    }

    const brokenImages = await page.evaluate(() =>
      Array.from(document.querySelectorAll('img'))
        .filter((img) => {
          const src = img.getAttribute('src');
          const style = window.getComputedStyle(img);
          return Boolean(src) && style.display !== 'none' && style.visibility !== 'hidden' && img.complete;
        })
        .filter((img) => img.naturalWidth === 0)
        .map((img) => img.getAttribute('src') || ''),
    );
    expect(brokenImages).toEqual([]);

    const info = await page.evaluate(async () => {
      const r = await fetch('/api/info');
      return { status: r.status, body: await r.json() };
    });
    expect(info.status).toBe(200);
    expect(info.body).toHaveProperty('kopi_target');

    const rilis = await page.evaluate(async () => {
      const r = await fetch('/api/rilis');
      return { status: r.status, body: await r.json() };
    });
    expect(rilis.status).toBe(200);
    expect(Array.isArray(rilis.body)).toBe(true);
    expect(rilis.body.some((x: { bab: number }) => x.bab === 4)).toBe(true);

    expect(badResponses).toEqual([]);
    expect(pageErrors).toEqual([]);
  });

  test('user can open Lapor bug dialog on home without pageerror', async ({ page }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    await page.addInitScript(() => {
      localStorage.setItem('lembur_bab1_v2', JSON.stringify({ intro: true, baru: true }));
    });
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof (window as unknown as { AES?: unknown }).AES === 'object');

    const splash = page.locator('#sSplash');
    if (await splash.isVisible().catch(() => false)) {
      await splash.click();
    }
    await expect(splash).toBeHidden({ timeout: 10_000 });

    await page.locator('#bBug').click();
    await expect(page.locator('#bugIn')).toBeVisible();
    expect(pageErrors).toEqual([]);
  });

  test('browser → API → DB roundtrip for klaim, redeem check, lists, bab 4, and bug report', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });

    const klaim = await page.evaluate(async () => {
      const r = await fetch('/api/klaim/cek/DEMO10');
      return { status: r.status, body: await r.json() };
    });
    expect(klaim.status).toBe(200);
    expect(typeof klaim.body.jumlah).toBe('number');

    const redeemCheck = await page.evaluate(async () => {
      const r = await fetch('/api/redeem/cek', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kode: 'DEMO10' }),
      });
      return { status: r.status, body: await r.json() };
    });
    expect(redeemCheck.status).toBe(200);
    expect(redeemCheck.body.valid).toBe(true);

    for (const endpoint of ['/api/traktir', '/api/ulasan', '/api/papan']) {
      const list = await page.evaluate(async (ep) => {
        const r = await fetch(ep);
        return { status: r.status, body: await r.json() };
      }, endpoint);
      expect(list.status, endpoint).toBe(200);
      expect(Array.isArray(list.body), `${endpoint} is array`).toBe(true);
    }

    const bab4 = await page.evaluate(async () => {
      const r = await fetch('/api/bab/4');
      return { status: r.status, body: await r.json() };
    });
    expect(bab4.status).toBe(200);
    expect(bab4.body).toHaveProperty('terkunci');

    const bug = await page.evaluate(async () => {
      const r = await fetch('/api/bug', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pesan: 'playwright-e2e-smoke', posisi: 'e2e', perangkat: 'chromium' }),
      });
      return { status: r.status, body: await r.json() };
    });
    expect(bug.status).toBe(200);
    expect(bug.body).toEqual({ ok: true });
  });

  test('/admin loads with HTTP 200, initializes AES shim, and has zero uncaught pageerrors', async ({ page }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    const res = await page.goto('/admin', { waitUntil: 'domcontentloaded' });
    expect(res?.status()).toBe(200);
    await page.waitForFunction(() => typeof (window as unknown as { AES?: unknown }).AES === 'object');
    expect(pageErrors).toEqual([]);
  });

  for (const path of ['/ketentuan.html', '/privasi.html']) {
    test(`${path} loads with HTTP 200, enforcing nonce CSP, and zero uncaught pageerrors`, async ({ page }) => {
      const pageErrors: string[] = [];
      const cspViolations: string[] = [];
      page.on('pageerror', (err) => pageErrors.push(err.message));
      page.on('console', (msg) => {
        if (msg.type() === 'error' && /Content Security Policy/i.test(msg.text())) {
          cspViolations.push(msg.text());
        }
      });

      const res = await page.goto(path, { waitUntil: 'domcontentloaded' });
      expect(res?.status()).toBe(200);
      expect(res?.headers()['content-security-policy']).toContain("'nonce-");
      expect(cspViolations).toEqual([]);
      expect(pageErrors).toEqual([]);
    });
  }

  test('/ serves the original game engine under enforcing CSP with zero violations and starts level 1', async ({ page }) => {
    const pageErrors: string[] = [];
    const cspViolations: string[] = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error' && /Content Security Policy/i.test(msg.text())) {
        cspViolations.push(msg.text());
      }
    });

    await page.addInitScript(() => {
      localStorage.setItem('lembur_bab1_v2', JSON.stringify({ intro: true, baru: true }));
    });
    const res = await page.goto('/', { waitUntil: 'domcontentloaded' });
    expect(res?.status()).toBe(200);
    expect(res?.headers()['content-security-policy']).toContain("script-src 'self'");

    const splash = page.locator('#sSplash');
    if (await splash.isVisible().catch(() => false)) await splash.click({ timeout: 2_000 }).catch(() => undefined);
    await expect(splash).toBeHidden({ timeout: 10_000 });
    await expect(page.locator('#sTitle')).toBeVisible();
    await expect(page.locator('#bStart')).toBeVisible();

    await page.locator('#bStart').click();
    await expect(page.locator('#sPlay')).toBeVisible({ timeout: 10_000 });

    expect(cspViolations).toEqual([]);
    expect(pageErrors).toEqual([]);
  });
});
