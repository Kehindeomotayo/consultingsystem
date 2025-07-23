// routes/patientsRoutes.js
const express = require('express');
const router = express.Router();
const { allPatients, singlePatient } = require('../controllers/patientController');
const { protect } = require('../middleware/auth');


router.get('/', protect, allPatients);

router.get('/:id', protect, singlePatient);

module.exports = router;