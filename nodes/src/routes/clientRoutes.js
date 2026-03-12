// src/routes/clientRoutes.js

const express = require('express');
const router = express.Router();
const {
  getAllClients,
  getClientById,
  createClient,
  updateClient,
  deleteClient,
} = require('../controllers/clientController');
const { authenticate } = require('../middleware/auth');
const { createClientSchema, updateClientSchema } = require('../validators/clientValidator');

const validate = (schema) => (req, res, next) => {
  const { error } = schema.validate(req.body);
  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }
  next();
};

/**
 * @swagger
 * tags:
 *   name: Clients
 *   description: Client management
 */

router.use(authenticate);

router.get('/', getAllClients);
router.get('/:id', getClientById);
router.post('/', validate(createClientSchema), createClient);
router.put('/:id', validate(updateClientSchema), updateClient);
router.delete('/:id', deleteClient);

module.exports = router;
