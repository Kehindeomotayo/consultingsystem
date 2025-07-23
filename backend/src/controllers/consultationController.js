const { Op } = require('sequelize');

const Consultation = require('../models/consultation');
const Message = require('../models/message');
const Callout = require('../models/Callout');
const User = require('../models/user');
const DoctorProfile = require('../models/doctorProfile');
const { startOfToday } = require('date-fns');
const { sendNotification } = require('./notificationController');

exports.create = async (req, res) => {
    try {
        const { patientId, doctorId = null, issue, type = 'text' } = req.body;

        if (!patientId || !issue || !type) {
            return res.status(400).json({ error: 'Missing required fields' });
        }

        // 1. Check if consultation already exists
        // For general consultations, doctorId might be null, so check accordingly
        let consultation = await Consultation.findOne({
            where: {
                patientId,
                doctorId,
            },
        });

        // 2. If no existing consultation, create a new one
        if (!consultation) {
            consultation = await Consultation.create({
                patientId,
                doctorId,
                type,
            });
        }

        // 3. Create a new message under this consultation
        const message = await Message.create({
            consultationId: consultation.id,
            senderId: patientId,
            content: issue,
            type,
        });

        // sendNotification to the doctor if assigned
        if (doctorId) {
            await sendNotification(doctorId, {
                type: 'message',
                title: 'New Consultation Message',
                message: `You have a new message from patient ID ${patientId} regarding consultation ID ${consultation.id}. Please check your dashboard for details.`,
            });
        }
        // sendNotification to the patient
        await sendNotification(patientId, {
            type: 'message',
            title: 'Consultation Created',
            message: `Your consultation has been created successfully. You can now send messages to your doctor.`,
        });

        res.status(201).json({
            consultation,
            message,
            message: 'Message sent successfully',
        });
    } catch (error) {
        console.error('Error creating consultation with message:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

exports.assignDoctor = async (req, res) => {
    try {
        const { consultationId, doctorId } = req.body;

        const consultation = await Consultation.findByPk(consultationId);
        if (!consultation) {
            return res.status(404).json({ error: 'Consultation not found' });
        }

        consultation.doctorId = doctorId;
        await consultation.save();

        res.json(consultation);
    } catch (error) {
        console.error('Error assigning doctor:', error);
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
// Update patient notes
exports.updatePatientNotes = async (req, res) => {
    try {
        const { id, notes } = req.body;

        if (!id || typeof notes !== 'string') {
            return res.status(400).json({ error: 'Missing or invalid fields' });
        }

        const consultation = await Consultation.findByPk(id);

        if (!consultation) {
            return res.status(404).json({ error: 'Consultation not found' });
        }

        // Optional: Only allow doctors to update
        if (req.user.role !== 'doctor') {
            return res.status(403).json({ error: 'Unauthorized to update notes' });
        }

        consultation.notes = notes;
        await consultation.save();

        // Notify the patient about the updated notes
        await sendNotification(consultation.patientId, {
            type: 'message',
            title: 'Consultation Notes Updated',
            message: `Your consultation notes have been updated. Please check your dashboard for details.`,
        });
        // Notify the doctor about the update
        await sendNotification(req.user.id, {
            type: 'message',
            title: 'Notes Updated',
            message: `You have successfully updated the notes for consultation ID ${consultation.id}.`,
        });

        res.status(200).json({ message: 'Notes updated successfully', consultation });
    } catch (error) {
        console.error('Error updating patient notes:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};


exports.getPatientConsultationStats = async (req, res) => {
    const { patientId } = req.params;

    try {
        // 1. Total unique doctors consulted
        const doctors = await Consultation.findAll({
            where: {
                patientId,
                doctorId: { [Op.ne]: null },
            },
            attributes: ['doctorId'],
            group: ['doctorId'],
        });

        const totalDoctors = doctors.length;

        // 2. Upcoming appointments (assuming `scheduledAt` is a future datetime field)
        const upcoming = await Consultation.count({
            where: {
                patientId,
                scheduledAt: { [Op.gte]: new Date() },
                status: { [Op.not]: 'completed' },
            },
        });

        res.json({ totalDoctors, upcoming });
    } catch (err) {
        console.error('Error fetching consultation stats:', err);
        res.status(500).json({ error: 'Failed to fetch consultation stats' });
    }
};

exports.getDoctorStats = async (req, res) => {
    const { doctorId } = req.params;
    console.log('Fetching stats for doctor:', doctorId);

    try {
        const totalConsultations = await Consultation.count({ where: { doctorId } });

        // Assuming "upcoming" means scheduled in the future
        const upcomingAppointments = await Consultation.count({
            where: {
                doctorId,
                scheduledAt: { [Op.gt]: new Date() },
                status: { [Op.notIn]: ['completed', 'archived'] } // Optional filter
            }
        });

        const totalPatients = await Consultation.count({
            where: { doctorId },
            distinct: true,
            col: 'patient_id' // use actual DB field name due to alias
        });

        res.json({ totalConsultations, upcomingAppointments, totalPatients });
    } catch (err) {
        console.error('Error fetching doctor stats:', err);
        res.status(500).json({ error: 'Failed to fetch stats' });
    }
};

exports.sendCallout = async (req, res) => {
    try {
        const { consultationId } = req.params;
        const { message, calloutTimeOption } = req.body;

        if (!message || typeof message !== 'string') {
            return res.status(400).json({ error: 'Callout message is required and must be a string.' });
        }

        const consultation = await Consultation.findByPk(consultationId);

        if (!consultation) {
            return res.status(404).json({ error: 'Consultation not found.' });
        }

        const isDoctor = req.user.role === 'doctor' && req.user.id === consultation.doctorId;
        const isPatient = req.user.role === 'patient' && req.user.id === consultation.patientId;

        if (!isDoctor && !isPatient) {
            return res.status(403).json({ error: 'Not authorized to send callout for this consultation.' });
        }

        // Save callout message and optional time option
        consultation.calloutMessage = message;
        consultation.calloutTimeOption = calloutTimeOption || null;
        consultation.calloutStatus = 'pending';

        await consultation.save();

        // Determine notification target
        const targetUserId = isDoctor ? consultation.patientId : consultation.doctorId;

        if (targetUserId) {
            await sendNotification(targetUserId, {
                type: 'callout',
                title: 'New Callout Request',
                message: `You have a new callout message: "${message}"`,
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Callout sent successfully.',
            data: {
                calloutMessage: consultation.calloutMessage,
                calloutTimeOption: consultation.calloutTimeOption,
                calloutStatus: consultation.calloutStatus,
            }
        });
    } catch (error) {
        console.error('Error sending callout:', error);
        return res.status(500).json({ error: 'Internal server error.' });
    }
};

exports.sendStandaloneCallout = async (req, res) => {
    try {
        const { message, callOutTimeOption } = req.body;
        const userId = req.user.id;
        const role = req.user.role;

        if (!message || typeof message !== 'string') {
            return res.status(400).json({ error: 'Callout message is required and must be a string.' });
        }

        const callout = await Callout.create({
            message,
            callOutTimeOption: callOutTimeOption || null,
            status: 'pending',
            patientId: userId,
            doctorId: null
        });

        // Optionally notify admins or doctors
        await sendNotification(userId, {
            type: 'standalone_callout',
            title: 'New Standalone Callout Request',
            message: `New callout created ${role} (ID: ${userId}): "${message}"`,
        });

        return res.status(201).json({
            success: true,
            message: 'Standalone callout created successfully.',
            data: callout,
        });
    } catch (error) {
        console.error('Error creating standalone callout:', error);
        return res.status(500).json({ error: 'Internal server error.' });
    }
};

exports.getCalloutStats = async (req, res) => {
    try {

        const totalCallouts = await Callout.count({
         
        });

        const pendingCallouts = await Callout.count({
            where: {
                status: 'pending',
                
            }
        });

        const acceptedCallouts = await Callout.count({
            where: {
                status: 'accepted'
            }
        });

        const rejectedCallouts = await Callout.count({
            where: {
                status: 'rejected'
            }
        });

        res.status(200).json({
            totalCallouts,
            pendingCallouts,
            acceptedCallouts,
            rejectedCallouts
        });
    } catch (error) {
        console.error('Error fetching callout stats:', error);
        res.status(500).json({ error: 'Failed to fetch callout stats' });
    }
};

exports.getUserStandaloneCallouts = async (req, res) => {
    try {
        const callouts = await Callout.findAll({
            where: { patientId: req.user.id },
            include: [{ model: User, as: 'doctor', attributes: ['firstName', 'lastName'] }],
            order: [['createdAt', 'DESC']]
        });

        res.status(200).json({ callouts: callouts || [] });

    } catch (err) {
        console.error('Error fetching standalone callouts:', err);
        res.status(500).json({ error: 'Failed to fetch callouts' });
    }
};

exports.getPendingStandaloneCallouts = async (req, res) => {
    try {
        const callouts = await Callout.findAll({
            where: { status: 'pending' },
            include: [
                {
                    model: User,
                    as: 'doctor',
                    attributes: ['firstName', 'lastName']
                },
                {
                    model: User,
                    as: 'patient',
                    attributes: ['firstName', 'lastName']
                }
            ],
            order: [['createdAt', 'DESC']]
        });

        res.status(200).json({ callouts: callouts || [] });

    } catch (err) {
        console.error('Error fetching pending standalone callouts:', err);
        res.status(500).json({ error: 'Failed to fetch callouts' });
    }
};

exports.respondToStandaloneCallout = async (req, res) => {
    try {
        const { calloutId } = req.params;
        const { status } = req.body;

        if (!['accepted', 'rejected'].includes(status)) {
            return res.status(400).json({ error: 'Status must be "accepted" or "rejected".' });
        }

        const callout = await Callout.findByPk(calloutId);

        if (!callout) {
            return res.status(404).json({ error: 'Callout not found.' });
        }

        // Only allow doctor to respond
        if (!req.user || !req.user.id) {
            return res.status(403).json({ error: 'Unauthorized: Missing doctor ID.' });
        }

        // Prevent double acceptance
        if (callout.status !== 'pending') {
            return res.status(400).json({ error: 'This callout has already been responded to.' });
        }



        callout.doctorId = req.user.id;


        callout.status = status;
        await callout.save();

        // Notify the patient
        await sendNotification(callout.patientId, {
            type: 'callout-response',
            title: `Callout ${status.charAt(0).toUpperCase() + status.slice(1)}`,
            message:
                status === 'accepted'
                    ? 'Your callout has been accepted by the doctor.'
                    : 'Your callout has been declined by the doctor.',
        });

        return res.status(200).json({
            success: true,
            message: `Callout ${status}.`,
            data: callout,
        });
    } catch (error) {
        console.error('Error responding to standalone callout:', error);
        return res.status(500).json({ error: 'Internal server error.' });
    }
};

exports.getCallout = async (req, res) => {
    try {
        const { consultationId } = req.params;

        const consultation = await Consultation.findByPk(consultationId, {
            attributes: ['id', 'calloutMessage', 'calloutStatus', 'calloutTimeOption', 'doctorId', 'patientId']
        });

        if (!consultation) {
            return res.status(404).json({ error: 'Consultation not found.' });
        }

        const isDoctor = req.user.role === 'doctor' && req.user.id === consultation.doctorId;
        const isPatient = req.user.role === 'patient' && req.user.id === consultation.patientId;

        if (!isDoctor && !isPatient) {
            return res.status(403).json({ error: 'Not authorized to view this callout.' });
        }

        return res.status(200).json({
            calloutMessage: consultation.calloutMessage,
            calloutStatus: consultation.calloutStatus,
            calloutTimeOption: consultation.calloutTimeOption
        });
    } catch (error) {
        console.error('Error fetching callout:', error);
        return res.status(500).json({ error: 'Internal server error.' });
    }
};

exports.respondToCallout = async (req, res) => {
    try {
        const { consultationId } = req.params;
        const { status } = req.body;

        const validStatuses = ['accepted', 'declined'];
        if (!validStatuses.includes(status)) {
            return res.status(400).json({ error: 'Status must be "accepted" or "declined".' });
        }

        const consultation = await Consultation.findByPk(consultationId);

        if (!consultation) {
            return res.status(404).json({ error: 'Consultation not found.' });
        }

        const isDoctor = req.user.role === 'doctor' && req.user.id === consultation.doctorId;
        const isPatient = req.user.role === 'patient' && req.user.id === consultation.patientId;

        if (!isDoctor && !isPatient) {
            return res.status(403).json({ error: 'Not authorized to respond to this callout.' });
        }


        consultation.calloutStatus = status;
        await consultation.save();

        // Notify the original requester
        const targetUserId = isDoctor ? consultation.patientId : consultation.doctorId;

        if (targetUserId) {
            await sendNotification(targetUserId, {
                type: 'callout-response',
                title: 'Callout Response',
                message: `The recipient has ${status} your callout.`,
            });
        }

        return res.status(200).json({
            success: true,
            message: `Callout ${status}.`,
            status: consultation.calloutStatus
        });
    } catch (error) {
        console.error('Error responding to callout:', error);
        return res.status(500).json({ error: 'Internal server error.' });
    }
};

