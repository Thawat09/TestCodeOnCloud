const request = require('supertest');
const { createApp } = require('../src/app');

describe('Health endpoint', () => {
  test('GET /healthz returns ok', async () => {
    const app = createApp();
    const res = await request(app).get('/healthz').expect(200);
    expect(res.body.status).toBe('ok');
    expect(res.body).toHaveProperty('timestamp');
  });
});
