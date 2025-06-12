const PatientProfile = require('../models/patientProfile');
const User = require('../models/user');
const Consultation = require('../models/consultation'); 

exports.allPatients = async (req, res) => {
    const { doctorId } = req.query;

    try {
        let patients = [];

        // console.log('Fetching patients for doctorId:', doctorId);
        if (doctorId) {
            // Get distinct patient userIds for consultations with this doctor
            const consultations = await Consultation.findAll({
                where: { doctorId },
                attributes: ['patientId'],
                group: ['patientId'],
            });

            const patientUserIds = consultations.map((c) => c.patientId);
            console.log('Patient userIds from consultations:', patientUserIds);
            if (patientUserIds.length === 0) {
                // No consultations, return empty list
                return res.json([]);
            }

            patients = await PatientProfile.findAll({
                where: { userId: patientUserIds },
                include: {
                    model: User,
                    attributes: ['id', 'email', 'role'],
                    where: { role: 'patient' },
                },
            });
        } else {
            // fallback: return all patients
            patients = await PatientProfile.findAll({
                include: {
                    model: User,
                    attributes: ['id', 'email', 'role'],
                    where: { role: 'patient' },
                },
            });
        }

        res.json(patients);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to fetch patients' });
    }
};


// Fetch a single patient by userId
exports.singlePatient = async (req, res) => {
    const { id } = req.params;

    try {
        const patient = await PatientProfile.findOne({
            where: { userId: id },
            include: {
                model: User,
                attributes: ['id', 'email', 'role'],
                where: { role: 'patient' }
            }
        });

        if (!patient) {
            return res.status(404).json({ error: 'Patient not found' });
        }

        res.json(patient);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to fetch patient' });
    }
};
