const express = require('express');
const router = express.Router();
const pagaController = require('../controllers/pagaController');

router.get('/', pagaController.initializePayment);

module.exports = router;
