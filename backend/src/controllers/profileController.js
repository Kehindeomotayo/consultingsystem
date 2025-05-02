const express = require('express');
const router = express.Router();
const PatientProfile = require('../models/patientProfile');
const DoctorProfile = require('../models/doctorProfile');
const LabProfile = require('../models/labProfile');
const PharmacyProfile = require('../models/pharmacyProfile');

exports.me = async (req, res) => {
    const { role, id: userId } = req.user;
    try {
        let profile;
        switch (role) {
            case 'patient':
                profile = await PatientProfile.findOne({ where: { userId } });
                break;
            case 'doctor':
                profile = await DoctorProfile.findOne({ where: { userId } });
                break;
            case 'lab':
                profile = await LabProfile.findOne({ where: { userId } });
                break;
            case 'pharmacy':
                profile = await PharmacyProfile.findOne({ where: { userId } });
                break;
            default:
                return res.status(403).json({ error: 'Unknown role' });
        }

        if (!profile) {
            return res.status(404).json({ error: 'Profile not found' });
        }

        res.json(profile);

    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch profile' });
    }
};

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

