const request = require('supertest');
const { createApp } = require('../src/app');

describe('Aplicacion Web Hola Mundo', () => {
  const app = createApp();

  test('GET / debe responder 200 y contener Hola Mundo', async () => {
    const response = await request(app).get('/');

    expect(response.status).toBe(200);
    expect(response.headers['content-type']).toMatch(/html/);
    expect(response.text).toContain('Hola Mundo');
  });

  test('GET /health debe responder 200 con estado ok', async () => {
    const response = await request(app).get('/health');

    expect(response.status).toBe(200);
    expect(response.body).toEqual({
      status: 'ok',
      message: 'Hola Mundo',
    });
  });

  test('Ruta inexistente debe responder 404', async () => {
    const response = await request(app).get('/ruta-que-no-existe');

    expect(response.status).toBe(404);
  });
});
