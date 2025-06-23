const express = require('express');
const router = express.Router();
const {
    createLabTest,
    getLabTestsByPatient,
    getLabTestsByLab,
    updateLabTest
} = require('../controllers/labTestController');

// POST /api/lab-tests
router.post('/', createLabTest);

// GET /api/lab-tests/:patientId
router.get('/:patientId', getLabTestsByPatient);

// GET /api/lab-tests/lab/:labId
router.get('/lab/:labId', getLabTestsByLab);

// Update lab test routes to include the new endpoints
router.put('/:testId', updateLabTest);

module.exports = router;
