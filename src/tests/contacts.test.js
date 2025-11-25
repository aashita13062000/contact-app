const request = require('supertest');
const app = require('../app');
const db = require('../../models');

let createdId;
const PREFIX = '/api/contacts';

beforeAll(async () => {
  await db.sequelize.sync({ force: true });
});

afterAll(async () => {
  await db.sequelize.close();
});

describe('Contacts API', () => {

  test('POST /contacts - create', async () => {
    const res = await request(app)
      .post(`${PREFIX}`)
      .send({ firstName: 'Test', lastName: 'User', email: 'test@example.com', phone: '9123456789' });

    expect(res.statusCode).toBe(201);
    createdId = res.body.id;
  });

  test('GET /contacts - list', async () => {
    const res = await request(app).get(`${PREFIX}`);
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test('GET /contacts/:id - get one', async () => {
    const res = await request(app).get(`${PREFIX}/${createdId}`);
    expect(res.statusCode).toBe(200);
    expect(res.body.id).toBe(createdId);
  });

  test('PUT /contacts/:id - update', async () => {
    const res = await request(app)
      .put(`${PREFIX}/${createdId}`)
      .send({ firstName: 'Updated', email: 'updated@example.com', phone: '9876543210' });

    expect(res.statusCode).toBe(200);
    expect(res.body.firstName).toBe('Updated');
  });

  test('PATCH /contacts/:id - partial update', async () => {
    const res = await request(app)
      .patch(`${PREFIX}/${createdId}`)
      .send({ lastName: 'Partial' });

    expect(res.statusCode).toBe(200);
    expect(res.body.lastName).toBe('Partial');
  });

  test('DELETE /contacts/:id - delete', async () => {
    const res = await request(app).delete(`${PREFIX}/${createdId}`);
    expect(res.statusCode).toBe(204);
  });

  test('GET /contacts/:id - 404 after delete', async () => {
    const res = await request(app).get(`${PREFIX}/${createdId}`);
    expect(res.statusCode).toBe(404);
  });
});
