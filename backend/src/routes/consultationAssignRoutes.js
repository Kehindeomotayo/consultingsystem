const express = require('express');
const router = express.Router();
const { protect, restrictTo } = require('../middleware/auth');
const generalConsultationController = require('../controllers/generalConsultationController');


// Assign a doctor to a consultation
router.post('/', protect, generalConsultationController.assignDoctor);

module.exports = router;
