const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const changestatusController = require('../controllers/changestatusController');

// Change consultation status (e.g. active or completed)
router.post('/', protect, changestatusController.changeStatus);

module.exports = router;
