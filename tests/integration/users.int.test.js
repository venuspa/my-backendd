const request = require('supertest');
const app = require('../../src/app');
const { pool } = require('../../src/db');

beforeAll(async () => {
  // garante que a tabela existe (caso rode sem compose)
  await pool.query('CREATE TABLE IF NOT EXISTS users (id SERIAL PRIMARY KEY, name TEXT NOT NULL, email TEXT UNIQUE NOT NULL)');
  // limpa antes do teste
  await pool.query('DELETE FROM users');
});

afterAll(async () => {
  await pool.end();
});

describe('Users API (integração c/ Postgres)', () => {
  it('cria e lista usuário', async () => {
    const create = await request(app).post('/users').send({ name: 'Ana', email: 'ana@ex.com' });
    expect(create.statusCode).toBe(201);
    expect(create.body).toHaveProperty('id');

    const list = await request(app).get('/users');
    expect(list.statusCode).toBe(200);
    const found = list.body.find(u => u.email === 'ana@ex.com');
    expect(found).toBeTruthy();
    expect(found.name).toBe('Ana');
  });

  it('não permite email duplicado', async () => {
    const res = await request(app).post('/users').send({ name: 'Outra', email: 'ana@ex.com' });
    expect(res.statusCode).toBe(409);
  });
});
