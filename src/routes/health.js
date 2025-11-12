const express = require('express');

function healthRouter() {
  const router = express.Router();
  router.get('/', (req, res) => {
    const uptime = process.uptime();
    const now = new Date().toISOString();
    res.json({ status: 'ok', uptime, timestamp: now });
  });
  return router;
}

module.exports = { healthRouter };
