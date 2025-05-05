// controllers/consultationController.js
const Consultation = require('../models/consultation');

exports.create = async (req, res) => {
    const patientId = req.user.id;

    const { doctorId, type, scheduledAt } = req.body;
    if (!doctorId || !type || !scheduledAt) {
        return res.status(400).json({ error: 'doctorId, type, and scheduledAt are required.' });
    }

    try {
        const consultation = await Consultation.create({
            patientId,
            doctorId,
            type,
            scheduledAt,
        });

        res.status(201).json({
            status: 'success',
            data: consultation
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to create consultation' });
    }
};

exports.getMyConsultations = async (req, res) => {
    try {
        const patientId = req.user.id;
        const consultations = await Consultation.findAll({
            where: { patientId },
            order: [['createdAt', 'DESC']],
            include: [{ association: 'Doctor', attributes: ['id', 'email'] }]
        });

        res.status(200).json({ data: consultations })
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch consultations' });
    }
}

exports.getConsultation = async (req, res) => {
    try {
        const { consultationId } = req.params;

        const consultation = await Consultation.findOne({
            where: { id: consultationId }
        });

        if (!consultation) {
            return res.status(404).json({ error: 'Consultation not found' });
        }

        res.status(200).json({ data: consultation })
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch consultation' });
    }
}


exports.getDoctorConsultations = async (req, res) => {
    try {
        const doctorId = req.user.id;
        const consultations = await Consultation.findAll({
            where: { doctorId },
            order: [['createdAt', 'DESC']],
            include: [{ association: 'Patient', attributes: ['id', 'email'] }]
        });

        res.status(200).json({ data: consultations });
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch consultations' });
    }
};


exports.respondToConsultation = async (req, res) => {
    const { consultationId } = req.params;
    const { action } = req.body;

    if (!['accept', 'decline'].includes(action)) {
        return res.status(400).json({ error: 'Invalid action' });
    }

    try {
        const consultation = await Consultation.findOne({
            where: { id: consultationId, doctorId: req.user.id }
        });

        if (!consultation) {
            return res.status(404).json({ error: 'Consultation not found' });
        }

        consultation.status = action === 'accept' ? 'accepted' : 'declined';
        if (action === 'accept') consultation.startedAt = new Date();

        await consultation.save();

        res.status(200).json({ message: `Consultation ${action}ed`, data: consultation });
    } catch (err) {
        res.status(500).json({ error: 'Failed to respond to consultation' });
    }
};


exports.completeConsultation = async (req, res) => {
    try {
        const doctorId = req.user.id;
        const { consultationId } = req.params;
        const { notes } = req.body;

        const consultation = await Consultation.findOne({
            where: {
                id: consultationId,
                doctorId,
                status: 'accepted',
            }
        });

        if (!consultation) {
            return res.status(404).json({ error: 'Consultation not found or not accepted yet' });
        }

        consultation.status = 'completed';
        consultation.endedAt = new Date();
        consultation.notes = notes;

        await consultation.save();

        res.status(200).json({ message: 'Consultation marked as completed', consultation });
    } catch (err) {
        res.status(500).json({ error: 'Failed to complete consultation' });
    }
};

