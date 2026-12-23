import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests/e2e',
  timeout: 30_000,
  retries: process.env.CI ? 1 : 0,
  use: {
    baseURL: process.env.BASE_URL || 'http://localhost:3100',
    headless: true,
    ...(process.env.PLAYWRIGHT_CHROME === '1' ? { channel: 'chrome' } : {}),
  },
});
