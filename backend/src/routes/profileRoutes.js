const express = require('express');
const router = express.Router();
const { me, updateProfile, uploadAvatar, uploadDegree, uploadCv } = require('../controllers/profileController');
const { protect } = require('../middleware/auth');
const upload = require('../middleware/upload');
const validators = require('../validators/profileValidators')
const { validationResult } = require('express-validator');
const { PutObjectCommand } = require('@aws-sdk/client-s3');
const { getSignedUrl } = require('@aws-sdk/s3-request-presigner');
const s3 = require('../utils/s3');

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

router.post('/uploads/sign-url', protect, async (req, res) => {
    const { fileName, fileType, folder } = req.body;
    if (!fileName || !fileType) {
        return res.status(400).json({ error: 'File name and type are required' });
    }

    const fileExt = fileName.split('.').pop();
    const safeFolder = folder ? `${folder}/` : '';

    const key = `${safeFolder}${req.user.id}/${Date.now()}.${fileExt}`;

    const params = {
        Bucket: process.env.AWS_S3_BUCKET,
        Key: key,
        ContentType: fileType,
        ACL: 'public-read' // Optional — may remove if Bucket Owner Enforced
    };

    const command = new PutObjectCommand(params);

    try {
        const uploadUrl = await getSignedUrl(s3, command, { expiresIn: 60 });

        return res.json({
            uploadUrl,
            key,
            fileUrl: `https://${process.env.AWS_S3_BUCKET}.s3.${process.env.AWS_REGION}.amazonaws.com/${key}`
        });
    } catch (err) {
        console.error('Error generating signed URL:', err);
        return res.status(500).json({ error: 'Error generating signed URL' });
    }
});


router.patch('/avatar', protect, uploadAvatar);
router.patch('/uploads/cv', protect, upload.single('cvUrl'), uploadCv);
router.patch('/uploads/degree', protect, upload.single('degreeCertificateUrl'), uploadDegree);

module.exports = router;