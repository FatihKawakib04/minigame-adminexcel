import { createApp } from './app.js';
import { env } from './config.js';
import { logger } from './lib/logger.js';

const app = createApp();
app.listen(env.PORT_API, () => logger.info(`API siap di port ${env.PORT_API}`));
