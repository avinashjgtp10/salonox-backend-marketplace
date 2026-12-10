import http from 'http';
import app from './app';
import { env } from './config/env';
import { logger } from './config/logger';
import { initSocket } from './config/socket';

const server = http.createServer(app);
initSocket(server);

// Start schedulers / queue workers here.

server.listen(env.port, () => logger.info(`Server listening on port ${env.port}`));

function shutdown(signal: string) {
  logger.info(`${signal} received, shutting down`);
  server.close(() => process.exit(0));
  setTimeout(() => process.exit(1), 10000).unref();
}
process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
