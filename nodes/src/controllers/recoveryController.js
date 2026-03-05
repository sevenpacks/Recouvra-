const RecoveryAction = require('../models/RecoveryAction');
const { recoveryActionSchema } = require('../validators/recoveryValidator');

exports.createRecoveryAction = async (req, res) => {
  const { error } = recoveryActionSchema.validate(req.body);
  if (error) return res.status(400).json({ error: error.details[0].message });
  const action = new RecoveryAction(req.body);
  await action.save();
  res.status(201).json(action);
};

exports.getRecoveryActionsByClient = async (req, res) => {
  const actions = await RecoveryAction.find({ clientId: req.params.clientId });
  res.json(actions);
};
