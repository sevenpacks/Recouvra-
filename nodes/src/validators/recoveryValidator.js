const Joi = require('joi');

const recoveryActionSchema = Joi.object({
  clientId: Joi.string().required(),
  invoiceId: Joi.string().allow(null, ''),
  type: Joi.string().valid('call', 'email', 'letter', 'visit').required(),
  description: Joi.string().required(),
  date: Joi.date().required(),
  agentId: Joi.string().required(),
});

module.exports = { recoveryActionSchema };
