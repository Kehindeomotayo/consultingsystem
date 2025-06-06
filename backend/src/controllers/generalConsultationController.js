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
