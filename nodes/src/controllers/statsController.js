const Invoice = require('../models/Invoice');
const Payment = require('../models/Payment');

exports.getOverview = async (req, res) => {
  const totalInvoices = await Invoice.countDocuments();
  const paidInvoices = await Invoice.countDocuments({ status: 'paid' });
  const unpaidInvoices = await Invoice.countDocuments({ status: { $ne: 'paid' } });
  const payments = await Payment.aggregate([
    { $group: { _id: null, total: { $sum: '$amount' } } }
  ]);
  const totalCollectedPayments = payments[0] ? payments[0].total : 0;
  res.json({
    totalInvoices,
    paidInvoices,
    unpaidInvoices,
    totalCollectedPayments
  });
};
