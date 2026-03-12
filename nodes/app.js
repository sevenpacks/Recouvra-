const express = require('express');
const mongoose = require('mongoose');
const invoiceRoutes = require('./src/routes/invoiceRoutes');
const paymentRoutes = require('./src/routes/paymentRoutes');
const recoveryRoutes = require('./src/routes/recoveryRoutes');
const statsRoutes = require('./src/routes/statsRoutes');

const app = express();
app.use(express.json());
app.use('/api/invoices', invoiceRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/recovery-actions', recoveryRoutes);
app.use('/api/stats', statsRoutes);

module.exports = app;
