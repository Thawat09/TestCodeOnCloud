const http = require('http');
const { createApp, logger } = require('./app');
const config = require('./config');

const app = createApp();
const server = http.createServer(app);

server.listen(config.port, () => {
  logger.info(`Server listening on port ${config.port}`);
});

function shutdown(signal) {
  logger.info({ signal }, 'Shutting down...');
  server.close(() => {
    logger.info('HTTP server closed');
    process.exit(0);
  });
  setTimeout(() => {
    logger.error('Forcing shutdown');
    process.exit(1);
  }, 10000).unref();
}

['SIGINT', 'SIGTERM'].forEach((sig) => process.on(sig, () => shutdown(sig)));
