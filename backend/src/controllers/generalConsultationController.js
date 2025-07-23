// controllers/generalConsultationController.js

const { Consultation } = require('../models'); // Adjust the path if needed
const { Op } = require('sequelize');

// Get all general consultations with no assigned doctor
exports.getUnassigned = async (req, res) => {
    try {
        const consultations = await Consultation.findAll({
            where: {
                doctorId: null // This checks for consultations without an assigned doctor
            },
            include: [
                {
                    association: 'patient',
                    attributes: ['id', 'email', 'role'],
                    include: [
                        {
                            association: 'patientProfile',
                            attributes: { exclude: ['createdAt', 'updatedAt'] }
                        }
                    ]
                },
                {
                    association: 'messages',
                    limit: 1,
                    order: [['createdAt', 'DESC']]
                }
            ],
            order: [['createdAt', 'DESC']]
        });

        res.status(200).json({ consultations });
    } catch (error) {
        console.error('Error fetching unassigned consultations:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

//  Assign a doctor to an unassigned consultation
exports.assignDoctor = async (req, res) => {
    try {
        const { consultationId, doctorId } = req.body;

        if (!consultationId || !doctorId) {
            return res.status(400).json({ error: 'consultationId and doctorId are required' });
        }

        const consultation = await Consultation.findByPk(consultationId);

        if (!consultation) {
            return res.status(404).json({ error: 'Consultation not found' });
        }

        // If it's already assigned
        if (consultation.doctorId) {
            return res.status(409).json({ error: 'Consultation already has a doctor assigned' });
        }

        consultation.doctorId = doctorId;
        await consultation.save();

        return res.status(200).json({ success: true, message: 'Doctor assigned successfully', consultation });
    } catch (error) {
        console.error('Error assigning doctor:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};
