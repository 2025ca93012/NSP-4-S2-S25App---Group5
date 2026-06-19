const request = require('supertest');
const app = require('../app');
const employeesController = require('../controllers/employeesController');

describe('Employee Directory API', () => {
  beforeEach(() => {
    employeesController._reset();
  });

  test('TC01: GET /api/employees returns employee list', async () => {
    const res = await request(app).get('/api/employees');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThanOrEqual(3);
  });

  test('TC02: POST /api/employees adds employee successfully', async () => {
    const newEmp = { name: 'Alice', department: 'HR', email: 'alice@example.com' };
    const res = await request(app).post('/api/employees').send(newEmp);
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('id');
    expect(res.body.name).toBe(newEmp.name);
  });

  test('TC03: DELETE /api/employees/:id removes employee successfully', async () => {
    const newEmp = { name: 'Bob', department: 'Ops', email: 'bob@example.com' };
    const addRes = await request(app).post('/api/employees').send(newEmp);
    expect(addRes.statusCode).toBe(200);
    const id = addRes.body.id;

    const delRes = await request(app).delete(`/api/employees/${id}`);
    expect(delRes.statusCode).toBe(200);

    const listRes = await request(app).get('/api/employees');
    const ids = listRes.body.map((e) => e.id);
    expect(ids).not.toContain(id);
  });

  test('TC04: API returns status code 200 for GET', async () => {
    const res = await request(app).get('/api/employees');
    expect(res.statusCode).toBe(200);
  });

  test('TC05: Invalid route returns 404', async () => {
    const res = await request(app).get('/api/unknown-route');
    expect(res.statusCode).toBe(404);
  });

  test('Extra: POST with missing fields returns 400', async () => {
    const res = await request(app).post('/api/employees').send({ name: 'NoEmail' });
    expect(res.statusCode).toBe(400);
  });

  test('Extra: DELETE non-existing returns 404', async () => {
    const res = await request(app).delete('/api/employees/99999');
    expect(res.statusCode).toBe(404);
  });

  test('Extra: GET / returns API message', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('message');
  });
});
