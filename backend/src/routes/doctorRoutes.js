const express = require('express');
const router = express.Router();
const { allDoctors, singleDoctor } = require('../controllers/doctorController');
const { protect } = require('../middleware/auth');


router.get('/all', protect, allDoctors);

router.get('/:id', protect, singleDoctor);

module.exports = router;