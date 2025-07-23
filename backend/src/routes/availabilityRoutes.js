const express = require('express');
const router = express.Router();
const availabilityController = require('../controllers/availabilityController');

// POST /api/consultations/availability/
router.post('/', availabilityController.setAvailability);

router.get('/free', availabilityController.getFreeSlots);

module.exports = router;
