const express = require('express');
const router = express.Router();
const { me, updateProfile, uploadAvatar, uploadDegree, uploadCv } = require('../controllers/profileController');
const { protect } = require('../middleware/auth');
const upload = require('../middleware/upload');
const validators = require('../validators/profileValidators')
const { validationResult } = require('express-validator');

router.get('/me', protect, me);

router.put('/me', protect, (req, res, next) => {
    const validator = validators[req.user.role];
    if (!validator) return res.status(403).json({ error: "Unknown role" });
    return Promise.all(validator.map(v => v.run(req))).then(() => {
        const errors = validationResult(req);
        console.log(errors);
        if (!errors.isEmpty()) {
            return res.status(422).json({ errors: errors.array() });
        }
        next();
    })
}, updateProfile);

router.patch('/avatar', protect, upload.single('avatar'), uploadAvatar);
router.patch('/uploads/cv', protect, upload.single('cvUrl'), uploadCv);
router.patch('/uploads/degree', protect, upload.single('degreeCertificateUrl'), uploadDegree);

module.exports = router;