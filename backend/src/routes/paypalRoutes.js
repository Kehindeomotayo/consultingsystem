const express = require('express');
const router = express.Router();
const paypalController = require('../controllers/paypalController');
const { protect } = require('../middleware/auth');

router.get('/', protect, paypalController.initiatePayment);
router.get('/callback', paypalController.verifyPayment);

module.exports = router;
