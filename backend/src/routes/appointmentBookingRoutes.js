const express = require('express');
const router = express.Router();
const { protect, restrictTo } = require('../middleware/auth');
const appointmentBookingController = require('../controllers/appointmentBookingController');

// Book a new appointment
router.post('/', protect, appointmentBookingController.bookAppointment);

// Get scheduled consultations for the logged-in doctor
router.get(
    '/doctor/scheduled',
    protect,
    restrictTo('doctor'),
    appointmentBookingController.getScheduledDoctorConsultations
);

// Get scheduled consultations for the logged-in patient
router.get(
    '/patient/scheduled',
    protect,
    restrictTo('patient'),
    appointmentBookingController.getScheduledPatientConsultations
);

module.exports = router;
