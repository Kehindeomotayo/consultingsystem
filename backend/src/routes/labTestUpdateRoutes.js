const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const { updateLabTest } = require('../controllers/labTestController');

// Set up multer storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/'); // Ensure this folder exists
  },
  filename: function (req, file, cb) {
    const uniqueName = `${Date.now()}-${file.originalname}`;
    cb(null, uniqueName);
  },
});

const upload = multer({ storage });

router.put('/:testId', upload.single('file'), updateLabTest);

module.exports = router;
