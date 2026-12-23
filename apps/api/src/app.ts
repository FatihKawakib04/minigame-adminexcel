import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { pinoHttp } from 'pino-http';
import { rateLimit } from 'express-rate-limit';
import { env } from './config.js';
import { logger } from './lib/logger.js';
import { errorHandler } from './middleware/http.js';
import { authRouter } from './routes/auth.js';
import { gameRouter } from './routes/game.js';
import { adminRouter } from './routes/admin.js';

export function createApp() {
  const app = express();
  app.set('trust proxy', 1);

  // Support both ESM default export and Vercel's CJS/namespace TS check for helmet.
  const helmetFn = (
    (helmet as unknown as { default?: (opts?: Record<string, unknown>) => express.RequestHandler }).default ?? helmet
  ) as (opts?: Record<string, unknown>) => express.RequestHandler;
  app.use(
    helmetFn({
      contentSecurityPolicy: false, // game statis inline-script; CSP ketat dipasang di reverse proxy (Caddy)
      crossOriginEmbedderPolicy: false,
    }),
  );
  app.use(
    cors({
      origin: env.corsOrigins.length ? env.corsOrigins : true,
      credentials: true,
    }),
  );
  app.use(express.json({ limit: '256kb' }));
  app.use(cookieParser());
  if (env.NODE_ENV !== 'test') app.use(pinoHttp({ logger, autoLogging: { ignore: (req) => req.url === '/healthz' } }));

  app.use('/api', rateLimit({ windowMs: 60 * 1000, limit: 300, standardHeaders: 'draft-7', legacyHeaders: false }));

  app.get('/healthz', (_req, res) => res.json({ ok: true, ts: new Date().toISOString() }));
  app.use('/api/auth', authRouter);
  app.use('/api', gameRouter);
  app.use('/api/admin', adminRouter);

  app.use((_req, res) => res.status(404).json({ error: 'NOT_FOUND' }));
  app.use(errorHandler);
  return app;
}

// Instance default untuk Vercel Node backend (export default app) dan `npm start`.
export default createApp();
