const mongoose = require('mongoose');

const recoveryActionSchema = new mongoose.Schema({
  clientId: { type: mongoose.Schema.Types.ObjectId, ref: 'Client', required: true },
  invoiceId: { type: mongoose.Schema.Types.ObjectId, ref: 'Invoice' },
  type: { type: String, enum: ['call', 'email', 'letter', 'visit'], required: true },
  description: { type: String, required: true },
  date: { type: Date, required: true },
  agentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
});

module.exports = mongoose.model('RecoveryAction', recoveryActionSchema);
