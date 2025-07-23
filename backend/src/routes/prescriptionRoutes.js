const express = require('express');
const router = express.Router();
const Prescription = require('../models/prescription');
const User = require('../models/user');
const { protect } = require('../middleware/auth');
const { sequelize } = require('../config/database');
const { Op } = require('sequelize');
const { sendNotification } = require('../controllers/notificationController');

// Doctor creates a prescription
router.post('/', protect, async (req, res) => {
    try {
        const { patientId, medicines, pharmacyId, consultationId } = req.body;
        const prescription = await Prescription.create({
            pharmacyId, // Optional: can be null initially
            patientId,
            doctorId: req.user.id, // From JWT
            medicines, // Format: [{ name: "Paracetamol", dosage: "500mg", duration: "7 days" }]
            consultationId
        });

        // Notify the patient about the new prescription
        await sendNotification(patientId, {
            type: 'prescription',
            title: 'New Prescription Created',
            message: `You have a new prescription from Dr. ${req.user.firstName}. Please check your dashboard for details.`,
        });
        // Notify the pharmacy about the new prescription
        if (pharmacyId) {
            await sendNotification(pharmacyId, {
                type: 'prescription',
                title: 'New Prescription Assigned',
                message: `A new prescription has been assigned to your pharmacy by Dr. ${req.user.firstName}. Please check your dashboard for details.`,
            });
        }
        // Notify the doctor about the prescription creation
        await sendNotification(req.user.id, {
            type: 'prescription',
            title: 'Prescription Created',
            message: `You have successfully created a prescription for patient ID ${patientId}.`,
        });
        res.status(201).json(prescription);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// Pharmacy views assigned prescriptions
router.get('/pharmacy/:pharmacyId', protect, async (req, res) => {
    const prescriptions = await Prescription.findAll({
        where: { pharmacyId: req.params.pharmacyId },
    });
    res.json(prescriptions);
});

// Update prescription status (e.g., fulfilled)
router.patch('/:id/status', protect, async (req, res) => {
    await Prescription.update(
        { status: req.body.status },
        { where: { id: req.params.id } }
    );

    await sendNotification(req.user.id, {
        type: 'prescription',
        title: 'Prescription Status Updated',
        message: `The status of your prescription ID ${req.params.id} has been updated to ${req.body.status}.`,
    });
    // Notify the patient about the status update
    const prescription = await Prescription.findByPk(req.params.id);
    if (prescription && prescription.patientId) {
        await sendNotification(prescription.patientId, {
            type: 'prescription',
            title: 'Prescription Status Updated',
            message: `The status of your prescription ID ${req.params.id} has been updated to ${req.body.status}. Please check your dashboard for details.`,
        });
    }
    // Notify the pharmacy about the status update
    if (prescription && prescription.pharmacyId) {
        await sendNotification(prescription.pharmacyId, {
            type: 'prescription',
            title: 'Prescription Status Updated',
            message: `The status of prescription ID ${req.params.id} has been updated to ${req.body.status}. Please check your dashboard for details.`,
        });
    }
    // Notify the doctor about the status update
    await sendNotification(prescription.doctorId, {
        type: 'prescription',
        title: 'Prescription Status Updated',
        message: `The status of your prescription ID ${req.params.id} has been updated to ${req.body.status}. Please check your dashboard for details.`,
    }); 

    
    res.sendStatus(200);
});

router.get('/volume', protect, async (req, res) => {
    const data = await Prescription.findAll({
        attributes: [
            [sequelize.fn('DATE', sequelize.col('createdAt')), 'day'],
            [sequelize.fn('COUNT', '*'), 'count']
        ],
        where: {
            pharmacyId: req.user.id,
            createdAt: { [Op.gte]: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) }
        },
        group: ['day'],
        order: [['day', 'ASC']]
    });
    res.json(data);
});

router.get('/recent', protect, async (req, res) => {
    const prescriptions = await Prescription.findAll({
        where: { pharmacyId: req.user.id },
        include: [{
            model: User,
            as: 'patient',
            attributes: ['firstName']
        }],
        order: [['createdAt', 'DESC']],
        limit: 10
    });

    const data = prescriptions.map(p => ({
        id: p.id,
        patientName: p.patient.firstName,
        medicines: p.medicines,
        status: p.status,
        createdAt: p.createdAt
    }));

    res.json(data);
});

router.get('/patient', protect, async (req, res) => {
    const prescriptions = await Prescription.findAll({
        where: { patientId: req.user.id },
        include: [{
            model: User,
            as: 'pharmacy',
            attributes: ['firstName']
        },
        {
            model: User,
            as: 'doctor',
            attributes: ['firstName', 'lastName']
        }],
        order: [['createdAt', 'DESC']],
        limit: 10
    });

    const data = prescriptions.map(p => ({
        id: p.id,
        doctorName: p.doctor.firstName + " " + p.doctor.lastName,
        pharmacy: p.pharmacy.firstName,
        medicines: p.medicines,
        status: p.status,
        createdAt: p.createdAt
    }));

    res.json(data);
})

router.get('/patient/:patientId', protect, async (req, res) => {
    const { patientId } = req.params;

    const prescriptions = await Prescription.findAll({
        where: { patientId },
        include: [
            {
                model: User,
                as: 'pharmacy',
                attributes: ['firstName']
            },
            {
                model: User,
                as: 'doctor',
                attributes: ['firstName', 'lastName']
            }
        ],
        order: [['createdAt', 'DESC']],
        limit: 10
    });

    const data = prescriptions.map(p => ({
        id: p.id,
        doctorName: p.doctor.firstName + " " + p.doctor.lastName,
        pharmacy: p.pharmacy.firstName,
        medicines: p.medicines,
        status: p.status,
        createdAt: p.createdAt
    }));

    res.json(data);
});

router.get('/doctor', protect, async (req, res) => {
    const { consultationId } = req.body
    const prescriptions = await Prescription.findAll({
        where: { doctorId: req.user.id, consultationId },
        include: [{
            model: User,
            as: 'pharmacy',
            attributes: ['firstName']
        }],
        order: [['createdAt', 'DESC']],
        limit: 10
    });

    const data = prescriptions.map(p => ({
        id: p.id,
        // doctorName: p.doctor.firstName,
        pharmacy: p.pharmacy.firstName,
        medicines: p.medicines,
        status: p.status,
        createdAt: p.createdAt
    }));

    res.json(data);
})

module.exports = router;