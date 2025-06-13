const express = require('express');
const router = express.Router();
const { protect, restrictTo } = require('../middleware/auth');
const appointmentBookingController = require('../controllers/appointmentBookingController');


router.post('/', protect, appointmentBookingController.bookAppointment);

module.exports = router;
