const express = require('express');
const router = express.Router();
const Prescription = require('../models/prescription');
const { protect } = require('../middleware/auth');

// Doctor creates a prescription
router.post('/', protect, async (req, res) => {
    try {
        const { patientId, medicines } = req.body;
        const prescription = await Prescription.create({
            patientId,
            doctorId: req.user.id, // From JWT
            medicines, // Format: [{ name: "Paracetamol", dosage: "500mg", duration: "7 days" }]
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
    res.sendStatus(200);
});

module.exports = router;