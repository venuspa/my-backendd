// tests/api/add.e2e.test.js
const request = require('supertest');
const app = require('../../src/app');

describe('GET /api/add', () => {
  it('retorna 5 quando a=2 e b=3', async () => {
    const res = await request(app).get('/api/add?a=2&b=3');
    expect(res.statusCode).toBe(200);
    expect(res.text).toBe('5');
  });

  it('retorna 400 quando parâmetros são inválidos', async () => {
    const res = await request(app).get('/api/add?a=x&b=3');
    expect(res.statusCode).toBe(400);
  });
});
