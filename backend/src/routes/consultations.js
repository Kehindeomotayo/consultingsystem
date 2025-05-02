const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const consultationController = require('../controllers/consultationController');

router.post('/', protect, consultationController.create);
router.get('/doctor', protect, consultationController.getDoctorConsultations);
router.patch('/:consultationId/respond', protect, consultationController.respondToConsultation);

module.exports = router;
