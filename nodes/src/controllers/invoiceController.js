const Invoice = require('../models/Invoice');
const { invoiceSchema } = require('../validators/invoiceValidator');

exports.getInvoices = async (req, res) => {
  const invoices = await Invoice.find();
  res.json(invoices);
};

exports.createInvoice = async (req, res) => {
  const { error } = invoiceSchema.validate(req.body);
  if (error) return res.status(400).json({ error: error.details[0].message });
  const invoice = new Invoice(req.body);
  await invoice.save();
  res.status(201).json(invoice);
};

exports.updateInvoice = async (req, res) => {
  const { error } = invoiceSchema.validate(req.body);
  if (error) return res.status(400).json({ error: error.details[0].message });
  const invoice = await Invoice.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!invoice) return res.status(404).json({ error: 'Invoice not found' });
  res.json(invoice);
};

exports.getInvoicesByClient = async (req, res) => {
  const invoices = await Invoice.find({ clientId: req.params.clientId });
  res.json(invoices);
};
