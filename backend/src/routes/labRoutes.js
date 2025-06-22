const express = require('express');
const router = express.Router();
const { getLabs } = require('../controllers/labController');

router.get('/', getLabs); // GET /api/labs

module.exports = router;
