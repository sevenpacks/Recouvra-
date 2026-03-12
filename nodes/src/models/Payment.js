const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema({
  invoiceId: { type: mongoose.Schema.Types.ObjectId, ref: 'Invoice', required: true },
  amount: { type: Number, required: true },
  paymentDate: { type: Date, required: true },
  method: { type: String, required: true },
  notes: { type: String }
});

module.exports = mongoose.model('Payment', paymentSchema);
