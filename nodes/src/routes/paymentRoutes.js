const express = require('express');
const router = express.Router();
const paymentController = require('../controllers/paymentController');

router.post('/', paymentController.createPayment);
router.get('/invoice/:invoiceId', paymentController.getPaymentsByInvoice);

module.exports = router;
