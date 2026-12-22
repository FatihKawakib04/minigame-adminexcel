import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',
    include: ['tests/**/*.test.ts'],
    env: {
      NODE_ENV: 'test',
      DATABASE_URL: process.env.DATABASE_URL ?? 'postgresql://aes:aes@localhost:5432/aes?schema=public',
      JWT_ACCESS_SECRET: 'test-access-secret-min-32-chars-long!!',
      JWT_REFRESH_SECRET: 'test-refresh-secret-min-32-chars-long!',
      GOOGLE_CLIENT_ID: 'test-client-id',
      ADMIN_EMAIL: 'adzoel@gmail.com',
      CORS_ORIGINS: 'http://localhost:3000',
      NODE_ENV_TEST: '1',
    },
    pool: 'forks',
    hookTimeout: 30_000,
    testTimeout: 30_000,
  },
});
