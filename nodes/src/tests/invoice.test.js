const request = require('supertest');
const app = require('../../app');
const mongoose = require('mongoose');
const Invoice = require('../models/Invoice');

describe('Invoice API', () => {
  beforeAll(async () => {
    await mongoose.connect(process.env.MONGO_URL);
  });
  afterAll(async () => {
    await mongoose.connection.close();
  });
  it('should create an invoice', async () => {
    const res = await request(app)
      .post('/api/invoices')
      .send({ clientId: new mongoose.Types.ObjectId(), amount: 100, dueDate: new Date() });
    expect(res.statusCode).toBe(201);
    expect(res.body.amount).toBe(100);
  });
  it('should get invoices', async () => {
    const res = await request(app).get('/api/invoices');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
});
