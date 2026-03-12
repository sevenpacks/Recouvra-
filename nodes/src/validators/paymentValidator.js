const Joi = require('joi');

const paymentSchema = Joi.object({
  invoiceId: Joi.string().required(),
  amount: Joi.number().required(),
  paymentDate: Joi.date().required(),
  method: Joi.string().required(),
  notes: Joi.string().allow(''),
});

module.exports = { paymentSchema };
