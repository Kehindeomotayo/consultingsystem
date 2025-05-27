const { Op } = require('sequelize');

const Consultation = require('../models/consultation');
const Message = require('../models/message');

// Start a new conversation
exports.create = async (req, res) => {
    try {
        const { doctorId, type } = req.body;
        const patientId = req.user.id;

        // Check if conversation already exists
        const existingConsultation = await Consultation.findOne({
            where: { patientId, doctorId }
        });

        if (existingConsultation) {
            return res.json(existingConsultation);
        }

        // Create new conversation
        const consultation = await Consultation.create({
            patientId,
            doctorId,
            type
        });

        res.status(201).json(consultation);
    } catch (error) {
        console.error('Error creating conversation:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

exports.getConsultation = async (req, res) => {
    try {
        const { consultationId } = req.params;

        // Verify user has access to this conversation
        const consultation = await Consultation.findOne({
            where: {
                id: consultationId,
                [Op.or]: [
                    { patientId: req.user.id },
                    { doctorId: req.user.id }
                ]
            },
            include: [
                {
                    association: 'doctor',
                    attributes: ['id', 'email', 'role'],
                    include: [
                        {
                            association: 'doctorProfile',
                            attributes: { exclude: ['createdAt', 'updatedAt'] }
                        }
                    ]
                },
                {
                    association: 'patient',
                    attributes: ['id', 'email', 'role'],
                    include: [
                        {
                            association: 'patientProfile',
                            attributes: { exclude: ['createdAt', 'updatedAt'] }
                        }
                    ]
                }
            ]

        });
        if (!consultation) {
            return res.status(404).json({ error: 'Conversation not found' });
        }
        res.json(consultation);
    }
    catch (error) {
        console.error('Error fetching conversation:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

// Get all conversations for current user
exports.getConsultations = async (req, res) => {
    try {
        const consultations = await Consultation.findAll({
            where: {
                [Op.or]: [
                    { patientId: req.user.id },
                    { doctorId: req.user.id }
                ]
            },
            include: [
                {
                    association: 'doctor',
                    attributes: ['id', 'email', 'role'],
                    include: [
                        {
                            association: 'doctorProfile',
                            attributes: { exclude: ['createdAt', 'updatedAt'] }
                        }
                    ]
                },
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
            ]

        });

        res.json(consultations);
    } catch (error) {
        console.error('Error fetching conversations:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

// Get messages for a specific conversation
exports.getConsultationMessages = async (req, res) => {
    try {
        const { consultationId } = req.params;

        // Verify user has access to this conversation
        const consultation = await Consultation.findOne({
            where: {
                id: consultationId,
                [Op.or]: [
                    { patientId: req.user.id },
                    { doctorId: req.user.id }
                ]
            }
        });

        if (!consultation) {
            return res.status(404).json({ error: 'Conversation not found' });
        }

        const messages = await Message.findAll({
            where: { consultationId },
            order: [['createdAt', 'ASC']],
            include: [
                {
                    association: 'Sender',
                    attributes: ['id', 'email', 'role'],
                }
            ]
        });

        res.json(messages);
    } catch (error) {
        console.error('Error fetching messages:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};