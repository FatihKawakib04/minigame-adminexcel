import app from './app.js';
import { env } from './config.js';
import { logger } from './lib/logger.js';

export default app;

// Vercel menjalankan export default sebagai function; proses lokal/docker tetap listen.
if (process.env.VERCEL !== '1' && env.NODE_ENV !== 'test') {
  app.listen(env.PORT_API, () => logger.info(`API siap di port ${env.PORT_API}`));
}
