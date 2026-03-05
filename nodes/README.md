# API Test Endpoints

Create Invoice
POST http://localhost:3000/api/invoices
{
  "clientId": "603d2f1c8b3e2a1a88e7c123",
  "amount": 100,
  "dueDate": "2026-03-10"
}

Get All Invoices
GET http://localhost:3000/api/invoices

Update Invoice
PUT http://localhost:3000/api/invoices/65e7c1f8b3e2a1a88e7c9999
{
  "clientId": "603d2f1c8b3e2a1a88e7c123",
  "amount": 150,
  "dueDate": "2026-03-15",
  "status": "pending"
}

Get Invoices by Client
GET http://localhost:3000/api/invoices/client/603d2f1c8b3e2a1a88e7c123

Register Payment
POST http://localhost:3000/api/payments
{
  "invoiceId": "65e7c1f8b3e2a1a88e7c9999",
  "amount": 100,
  "paymentDate": "2026-03-11",
  "method": "bank_transfer",
  "notes": "First payment"
}

Get Payments by Invoice
GET http://localhost:3000/api/payments/invoice/65e7c1f8b3e2a1a88e7c9999

Create Recovery Action
POST http://localhost:3000/api/recovery-actions
{
  "clientId": "603d2f1c8b3e2a1a88e7c123",
  "invoiceId": "65e7c1f8b3e2a1a88e7c9999",
  "type": "call",
  "description": "Called client for payment",
  "date": "2026-03-12",
  "agentId": "603d2f1c8b3e2a1a88e7c456"
}

Get Recovery Actions by Client
GET http://localhost:3000/api/recovery-actions/client/603d2f1c8b3e2a1a88e7c123

Get Statistics Overview
GET http://localhost:3000/api/stats/overview
