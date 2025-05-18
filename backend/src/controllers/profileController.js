const PatientProfile = require('../models/patientProfile');
const DoctorProfile = require('../models/doctorProfile');
const LabProfile = require('../models/labProfile');
const PharmacyProfile = require('../models/pharmacyProfile');
const User = require('../models/user');
const path = require('path');
const fs = require('fs');

exports.me = async (req, res) => {
    const { role, id: userId } = req.user;

    const user = await User.findOne({
        where: { id: userId },
        include: [
            {
                association: 'patientProfile',
                attributes: { exclude: ['createdAt', 'updatedAt'] },
                required: false
            },
            {
                association: 'doctorProfile',
                attributes: { exclude: ['createdAt', 'updatedAt'] },
                required: false
            },
            {
                association: 'labProfile',
                attributes: { exclude: ['createdAt', 'updatedAt'] },
                required: false
            },
            {
                association: 'pharmacyProfile',
                attributes: { exclude: ['createdAt', 'updatedAt'] },
                required: false
            }
        ]
    });

    const profileMap = {
        patient: user.patientProfile,
        doctor: user.doctorProfile,
        lab: user.labProfile,
        pharmacy: user.pharmacyProfile
    };

    const payload = {
        id: user.id,
        email: user.email,
        role: user.role,
        profile: profileMap[user.role]
    }

    res.status(200).json({
        status: 'success',
        user: payload,
        token: user.token
    });
}

exports.updateProfile = async (req, res) => {
    const { role, id: userId } = req.user;

    const models = {
        patient: PatientProfile,
        doctor: DoctorProfile,
        lab: LabProfile,
        pharmacy: PharmacyProfile,
    };

    const ProfileModel = models[role];

    if (!ProfileModel) {
        return res.status(403).json({ error: 'Unknown role' });
    }

    try {
        const profile = await ProfileModel.findOne({ where: { userId } });

        if (!profile) {
            return res.status(404).json({ error: 'Profile not found' });
        }

        await profile.update(req.body);

        res.json(profile);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to update profile' });
    }
};

exports.uploadAvatar = async (req, res) => {

    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No file uploaded' });
        }

        const { role } = req.user;

        const models = {
            patient: PatientProfile,
            doctor: DoctorProfile,
            lab: LabProfile,
            pharmacy: PharmacyProfile,
        };

        const ProfileModel = models[role];

        const profile = await ProfileModel.findOne({ where: { userId: req.user.id } });
        if (!profile) {
            return res.status(404).json({ error: 'Profile not found' });
        }

        // Delete old avatar if exists
        if (profile.avatar) {
            const oldPath = path.join(__dirname, '../uploads/avatars', profile.avatar);
            if (fs.existsSync(oldPath)) {
                fs.unlinkSync(oldPath);
            }
        }

        // Update with new avatar path
        const avatarPath = `/uploads/avatars/${req.file.filename}`;
        await profile.update({ avatar: avatarPath });

        res.json({ avatar: avatarPath });
    } catch (error) {
        console.error('Avatar upload error:', error);
        res.status(500).json({ error: 'Failed to upload avatar' });
    }

};

