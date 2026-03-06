// src/routes/userRoutes.js

const express = require('express');
const router = express.Router();
const {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
} = require('../controllers/userController');
const { authenticate, authorize } = require('../middleware/auth');
const { createUserSchema, updateUserSchema } = require('../validators/userValidator');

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
 *   name: Users
 *   description: User management
 */

router.use(authenticate);

router.get(
  '/',
  authorize('admin', 'manager'),
  getAllUsers
);

router.get(
  '/:id',
  authorize('admin', 'manager'),
  getUserById
);

router.post(
  '/',
  authorize('admin'),
  validate(createUserSchema),
  createUser
);

router.put(
  '/:id',
  authorize('admin'),
  validate(updateUserSchema),
  updateUser
);

router.delete(
  '/:id',
  authorize('admin'),
  deleteUser
);

module.exports = router;
