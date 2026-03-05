const request = require('supertest');
const app = require('../../app');
const mongoose = require('mongoose');
const Invoice = require('../models/Invoice');
const Payment = require('../models/Payment');

describe('Payment API', () => {
  let invoiceId;
  beforeAll(async () => {
    await mongoose.connect(process.env.MONGO_URL);
    const invoice = new Invoice({ clientId: new mongoose.Types.ObjectId(), amount: 200, dueDate: new Date() });
    await invoice.save();
    invoiceId = invoice._id;
  });
  afterAll(async () => {
    await mongoose.connection.close();
  });
  it('should register a payment', async () => {
    const res = await request(app)
      .post('/api/payments')
      .send({ invoiceId, amount: 100, paymentDate: new Date(), method: 'cash' });
    expect(res.statusCode).toBe(201);
    expect(res.body.amount).toBe(100);
  });
});
