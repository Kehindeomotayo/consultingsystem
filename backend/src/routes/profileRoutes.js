const express = require('express');
const router = express.Router();
const { me, updateProfile } = require('../controllers/profileController');
const { protect } = require('../middleware/auth');
const validators = require('../validators/profileValidators')
const { validationResult } = require('express-validator');

router.get('/me', protect, me);

router.put('/me', protect, (req, res, next) => {
    console.log(req.user);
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

module.exports = router;