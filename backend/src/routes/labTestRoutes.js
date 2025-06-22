const express = require('express');
const router = express.Router();
const { createLabTest, getLabTestsByPatient } = require('../controllers/labTestController');

router.post('/', createLabTest); // POST /api/lab-tests
router.get('/:patientId', getLabTestsByPatient); // GET /api/lab-tests/:patientId

module.exports = router;
