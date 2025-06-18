const express = require('express');
const router = express.Router();
const { protect, restrictTo } = require('../middleware/auth');
const Pharmacy = require('../models/pharmacyProfile');
const Prescription = require('../models/prescription');
const Inventory = require('../models/inventory');
const Consultation = require('../models/consultation')
const User = require('../models/user');
const { Op } = require('sequelize');

router.get('/', protect, async (req, res) => {
    try {
        const pharmacies = await Pharmacy.findAll({
            attributes: ['id', 'userId', 'address', 'avatar', 'pharmacyName', 'contact'], // Adjust attributes as needed
            order: [['createdAt', 'DESC']] // Optional: order by creation date
        });
        res.json(pharmacies);
    } catch (error) {
        console.error('Error fetching pharmacies:', error);
        res.status(500).json({ error: 'Failed to fetch pharmacies' });
    }
});

// routes/pharmacyRoutes.js
router.get('/dashboard/stats', protect, restrictTo('pharmacy'), async (req, res) => {
    const pharmacyId = req.user.id;

    const stats = {
        todaysPrescriptions: await Prescription.count({
            where: {
                pharmacyId,
                createdAt: {
                    [Op.gte]: new Date().setHours(0, 0, 0, 0)
                }
            }
        }),
        pendingFulfillment: await Prescription.count({
            where: {
                pharmacyId,
                status: 'pending'
            }
        }),
        outOfStockItems: await Inventory.count({
            where: {
                pharmacyId,
                quantity: { [Op.lte]: 0 }
            }
        }),
        readyForPickup: await Prescription.count({
            where: {
                pharmacyId,
                status: 'ready',
                updatedAt: {
                    [Op.gte]: new Date().setHours(0, 0, 0, 0)
                }
            }
        }),
        // Add trend calculations based on previous period comparisons
        prescriptionsTrend: calculateTrend(20, 10),
        fulfillmentTrend: calculateTrend(30, 50),
        // ... other trends
    };

    res.json(stats);
});

function calculateTrend(current, previous) {
    if (previous === 0) return 100;
    return Math.round(((current - previous) / previous) * 100);
}

router.get('/prescriptions', protect, restrictTo('pharmacy'), async (req, res) => {
    const prescriptions = await Prescription.findAll({
        where: { pharmacyId: req.user.id },
        include: [
            { model: User, as: 'patient', attributes: ['id', 'firstName'] },
            { model: User, as: 'doctor', attributes: ['id', 'firstName'] }
        ],
        order: [['createdAt', 'DESC']]
    });
    res.json(prescriptions);
});

router.get('/prescriptions/:id', protect, restrictTo('pharmacy'), async (req, res) => {
    const prescription = await Prescription.findByPk(req.params.id, {
        include: [
            { model: User, as: 'patient', attributes: ['id', 'firstName'] },
            { model: User, as: 'doctor', attributes: ['id', 'firstName'] },
        ]
    });

    if (!prescription || prescription.pharmacyId !== req.user.id) {
        return res.status(404).json({ error: 'Prescription not found' });
    }

    res.json(prescription);
});

router.patch('/prescriptions/:id/status', protect, restrictTo('pharmacy'), async (req, res) => {
    const prescription = await Prescription.findByPk(req.params.id);

    if (!prescription || prescription.pharmacyId !== req.user.id) {
        return res.status(404).json({ error: 'Prescription not found' });
    }

    await prescription.update({ status: req.body.status });
    res.json(prescription);
});

module.exports = router;