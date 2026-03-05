const Joi = require('joi');

const invoiceSchema = Joi.object({
  clientId: Joi.string().required(),
  amount: Joi.number().required(),
  dueDate: Joi.date().required(),
  status: Joi.string().valid('pending', 'partially_paid', 'paid', 'overdue'),
});

module.exports = { invoiceSchema };
