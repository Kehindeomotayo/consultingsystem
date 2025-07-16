const express = require('express');
const router = express.Router();
const remitaController = require('../controllers/remitaController');

router.get('/', remitaController.initializePayment);

module.exports = router;
