// routes/generalConsultations.js
const express = require('express');
const router = express.Router();
const { protect, restrictTo } = require('../middleware/auth');
const generalConsultationController = require('../controllers/generalConsultationController');

// Get all general consultations
router.get('/', protect, generalConsultationController.getUnassigned);

// Get all general consultations with no assigned doctor
// to protect later
// router.get('/', protect, restrictTo('admin', 'doctor'), generalConsultationController.getUnassigned);

module.exports = router;
