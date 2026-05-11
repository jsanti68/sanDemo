const request = require('supertest');
const app = require('../app');

describe('Auth endpoints', () => {
  const user = { name: 'Test User', email: 'test@example.com', password: 'password123' };
  let token;

  it('POST /api/v1/auth/register — creates a user', async () => {
    const res = await request(app).post('/api/v1/auth/register').send(user);
    expect(res.statusCode).toBe(201);
    expect(res.body.data.token).toBeDefined();
    expect(res.body.data.user.email).toBe(user.email);
  });

  it('POST /api/v1/auth/register — rejects duplicate email', async () => {
    const res = await request(app).post('/api/v1/auth/register').send(user);
    expect(res.statusCode).toBe(409);
  });

  it('POST /api/v1/auth/login — returns token on valid credentials', async () => {
    const res = await request(app)
      .post('/api/v1/auth/login')
      .send({ email: user.email, password: user.password });
    expect(res.statusCode).toBe(200);
    token = res.body.data.token;
    expect(token).toBeDefined();
  });

  it('GET /api/v1/auth/me — returns current user with valid token', async () => {
    const res = await request(app)
      .get('/api/v1/auth/me')
      .set('Authorization', `Bearer ${token}`);
    expect(res.statusCode).toBe(200);
    expect(res.body.data.user.email).toBe(user.email);
  });

  it('GET /api/v1/auth/me — rejects missing token', async () => {
    const res = await request(app).get('/api/v1/auth/me');
    expect(res.statusCode).toBe(401);
  });
});
