const express = require('express');
const router = express.Router();
const { referPatient } = require('../controllers/referController');
const { protect } = require('../middleware/auth');

router.post('/:patientId', protect, referPatient);

module.exports = router;
