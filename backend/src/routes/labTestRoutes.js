const express = require('express');
const router = express.Router();
const {
    createLabTest,
    getLabTestsByPatient,
    getLabTestsByLab,
    getLabTestStatsByLab,
    getLabTestStatsByDoctor,
    getLabTestStatsByPatient
} = require('../controllers/labTestController');

// POST /api/lab-tests
router.post('/', createLabTest);

// GET /api/lab-tests/:patientId
router.get('/:patientId', getLabTestsByPatient);

// GET /api/lab-tests/lab/:labId
router.get('/lab/:labId', getLabTestsByLab);

router.get('/stats/lab/:labId', getLabTestStatsByLab);
router.get('/stats/doctor/:doctorId', getLabTestStatsByDoctor);
router.get('/stats/patient/:patientId', getLabTestStatsByPatient);



module.exports = router;
