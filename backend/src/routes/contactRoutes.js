const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');

const contactController = require('../controllers/contactController');

// Route to handle contact form submission
router.post('/', protect, contactController.submitContactForm);


module.exports = router;
