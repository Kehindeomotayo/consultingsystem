const express = require('express');
const router = express.Router();
const paystackController = require('../controllers/paystackController');

router.get('/', paystackController.initializePayment);

module.exports = router;
