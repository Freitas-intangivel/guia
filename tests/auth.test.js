const request = require('supertest');
const app = require('../app');
const db = require('../config/db');

describe('Auth Tests', () => {
  // Aumenta o timeout para 10 segundos
  jest.setTimeout(10000);

  // Limpa o banco antes dos testes
  beforeAll(async () => {
    await db.query('DELETE FROM usuarios WHERE email = ?', ['test@example.com']);
  });

  // Limpa o banco após os testes
  afterAll(async () => {
    await db.query('DELETE FROM usuarios WHERE email = ?', ['test@example.com']);
    await db.end();
  });

  it('should register a new user', async () => {
    const response = await request(app)
      .post('/auth/register')
      .set('Content-Type', 'application/json')
      .send({
        nome: 'Test User',
        email: 'test@example.com',
        senha: 'password123',
        tipo: 'aluno'
      });
    
    expect(response.status).toBe(201);
    expect(response.body.message).toBe('Usuário registrado com sucesso!');
  });

  it('should login an existing user', async () => {
    const response = await request(app)
      .post('/auth/login')
      .set('Content-Type', 'application/json')
      .send({
        email: 'test@example.com',
        senha: 'password123'
      });
    
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('token');
  });
});