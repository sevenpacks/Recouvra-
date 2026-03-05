const Payment = require('../models/Payment');
const Invoice = require('../models/Invoice');
const { paymentSchema } = require('../validators/paymentValidator');

exports.createPayment = async (req, res) => {
  const { error } = paymentSchema.validate(req.body);
  if (error) return res.status(400).json({ error: error.details[0].message });
  const payment = new Payment(req.body);
  await payment.save();
  const payments = await Payment.find({ invoiceId: req.body.invoiceId });
  const totalPaid = payments.reduce((sum, p) => sum + p.amount, 0);
  const invoice = await Invoice.findById(req.body.invoiceId);
  if (!invoice) return res.status(404).json({ error: 'Invoice not found' });
  if (totalPaid >= invoice.amount) {
    invoice.status = 'paid';
  } else if (totalPaid > 0) {
    invoice.status = 'partially_paid';
  }
  await invoice.save();
  res.status(201).json(payment);
};

exports.getPaymentsByInvoice = async (req, res) => {
  const payments = await Payment.find({ invoiceId: req.params.invoiceId });
  res.json(payments);
};
