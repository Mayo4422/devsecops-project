const request = require('supertest');
const app = require('./index');

describe('API Tests', () => {
  test('GET / responde con status ok', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('ok');
  });

  test('GET /products retorna lista', async () => {
    const res = await request(app).get('/products');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test('POST /login sin datos retorna 400', async () => {
    const res = await request(app).post('/login').send({});
    expect(res.statusCode).toBe(400);
  });
});
