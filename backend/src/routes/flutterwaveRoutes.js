const express = require('express');
const router = express.Router();
const flutterwaveController = require('../controllers/flutterwaveController');

router.get('/', flutterwaveController.initializePayment); 

module.exports = router;
