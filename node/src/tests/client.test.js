// src/tests/client.test.js

const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../../app');
const Client = require('../models/Client');
const User = require('../models/User');

const mongoURI = 'mongodb://localhost:27017/recouvra_test';

jest.setTimeout(30000);

let token;

beforeAll(async () => {
  await mongoose.connect(mongoURI);
  // create admin user and get token
  const user = new User({
    name: 'Admin',
    email: 'admin@test.com',
    password: 'password123',
    role: 'admin',
  });
  await user.save();

  const res = await request(app)
    .post('/api/auth/login')
    .send({ email: 'admin@test.com', password: 'password123' });
  token = res.body.token;
});

afterAll(async () => {
  await mongoose.connection.dropDatabase();
  await mongoose.connection.close();
});

afterEach(async () => {
  await Client.deleteMany({});
});

describe('Client endpoints', () => {
  it('should create a client when authenticated', async () => {
    const res = await request(app)
      .post('/api/clients')
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'Client A',
        email: 'client@example.com',
      });
    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty('_id');
    expect(res.body.name).toBe('Client A');
  });
});
