const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { updateLabTest } = require('../controllers/labTestController');

// Ensure 'uploads/results' directory exists
const resultsDir = path.join(__dirname, '../uploads/results');
if (!fs.existsSync(resultsDir)) {
  fs.mkdirSync(resultsDir, { recursive: true });
}

// Set up multer storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, resultsDir); // Save directly to /uploads/results
  },
  filename: function (req, file, cb) {
    const uniqueName = `${Date.now()}-${file.originalname}`;
    cb(null, uniqueName);
  },
});

const upload = multer({ storage });

router.put('/:testId', upload.single('file'), updateLabTest);

module.exports = router;
