const express = require('express');
const router = express.Router();
const recoveryController = require('../controllers/recoveryController');

router.post('/', recoveryController.createRecoveryAction);
router.get('/client/:clientId', recoveryController.getRecoveryActionsByClient);

module.exports = router;
