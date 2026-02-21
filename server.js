const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();
const app = express();
app.use(express.json());
app.use(express.static('public'));
const authRoutes = require('./routes/auth');
const imeiRoutes = require('./routes/imei');
const paymentRoutes = require('./routes/payment');
app.use('/api/auth', authRoutes);
app.use('/api/imei', imeiRoutes);
app.use('/api/payment', paymentRoutes);
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
