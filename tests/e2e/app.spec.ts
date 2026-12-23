import { expect, test } from '@playwright/test';

test.describe('Admin Excel Simulator E2E', () => {
  test('home loads game, initializes AES shim, and serves same-origin API data', async ({ page }) => {
    const pageErrors: string[] = [];
    const badResponses: string[] = [];

    page.on('pageerror', (err) => pageErrors.push(err.message));
    page.on('response', (res) => {
      const url = new URL(res.url());
      if (
        (url.pathname.startsWith('/api/') || url.pathname.startsWith('/game/')) &&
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

  test('browser → API → DB roundtrip for klaim check, bab 4, and bug report', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });

    const klaim = await page.evaluate(async () => {
      const r = await fetch('/api/klaim/cek/DEMO10');
      return { status: r.status, body: await r.json() };
    });
    expect(klaim.status).toBe(200);
    expect(typeof klaim.body.jumlah).toBe('number');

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

  for (const path of ['/admin', '/ketentuan.html', '/privasi.html']) {
    test(`${path} loads with HTTP 200 and zero uncaught pageerrors`, async ({ page }) => {
      const pageErrors: string[] = [];
      page.on('pageerror', (err) => pageErrors.push(err.message));

      const res = await page.goto(path, { waitUntil: 'domcontentloaded' });
      expect(res?.status()).toBe(200);
      expect(pageErrors).toEqual([]);
    });
  }
});
