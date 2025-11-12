const express = require('express');
const pino = require('pino');
const routes = require('./routes');
const config = require('./config');

const logger = pino({
  name: config.appName,
  level: process.env.LOG_LEVEL || 'info',
});

function createApp() {
  const app = express();
  app.use(express.json());

  // Simple request timer
  app.use((req, res, next) => {
    req.startTime = Date.now();
    next();
  });

  app.use('/', routes({ logger }));

  // 404 handler
  app.use((req, res, next) => {
    res.status(404).json({ error: 'Not Found' });
  });

  // Error handler
  app.use((err, req, res, next) => {
    logger.error({ err }, 'Unhandled error');
    res.status(err.status || 500).json({ error: 'Internal Server Error' });
  });

  return app;
}

module.exports = { createApp, logger };
