const express = require('express');
const router = express.Router();
const { protect, restrictTo } = require('../middleware/auth');
const consultationController = require('../controllers/consultationController');

router.post('/', protect, consultationController.create);
router.get('/', protect, consultationController.getConsultations);
router.get('/:consultationId', protect, consultationController.getConsultation);
router.get('/:consultationId/messages', protect, consultationController.getConsultationMessages);
// Add doctor to existing consultation
router.patch('/:consultationId/assign-doctor', protect, consultationController.assignDoctor);

// router.get('/doctor', protect, consultationController.getDoctorConsultations);
// router.patch('/:consultationId/respond', protect, consultationController.respondToConsultation);
// router.patch('/:consultationId/complete', protect, restrictTo('doctor'), consultationController.completeConsultation);

router.get('/stats/patient/:patientId', protect, consultationController.getPatientConsultationStats);
router.get('/stats/doctor/:doctorId', protect, consultationController.getDoctorStats);
router.get('/stats/callouts', protect, consultationController.getCalloutStats);


module.exports = router;
