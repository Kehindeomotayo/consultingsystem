const express = require('express');
const router = express.Router();
const { verifyPayment } = require('../controllers/paymentController');

router.get('/', verifyPayment);

module.exports = router;
