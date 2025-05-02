const express = require('express');
const router = express.Router();
const { me, updateProfile } = require('../controllers/profileController');
const { protect } = require('../middleware/auth');

router.get('/me', protect, me);
router.put('/me', protect, updateProfile);

module.exports = router;