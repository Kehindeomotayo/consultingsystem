// routes/updatepatientnotesRoutes.js

const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const consultationController = require('../controllers/consultationController');

// Add route for updating patient notes
router.post('/', protect, consultationController.updatePatientNotes);

module.exports = router;
