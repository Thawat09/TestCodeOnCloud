const express = require('express');
const { healthRouter } = require('./health');
const pkg = require('../../package.json');

module.exports = function routes({ logger }) {
  const router = express.Router();

  router.use('/healthz', healthRouter());

  router.get('/version', (req, res) => {
    res.json({ name: pkg.name, version: pkg.version });
  });

  router.get('/', (req, res) => {
    res.json({ message: 'OK' });
  });

  return router;
};
