const Consultation = require('../models/consultation');

// POST /api/changestatus
exports.changeStatus = async (req, res) => {
  const { consultationId, status } = req.body;

  // Only allow status to be 'active' or 'completed' currently using for the patiend to resolve the consultation
  const allowedStatuses = ['active', 'completed'];
  if (!consultationId || !allowedStatuses.includes(status)) {
    return res.status(400).json({ error: 'Invalid consultation ID or status value' });
  }

  try {
    const consultation = await Consultation.findByPk(consultationId);

    if (!consultation) {
      return res.status(404).json({ error: 'Consultation not found' });
    }

    // Optional: ensure only the patient who owns the consultation can update it
    if (consultation.patientId !== req.user.id) {
      return res.status(403).json({ error: 'Unauthorized to update this consultation' });
    }

    consultation.status = status;

    // Optionally set endedAt when completed
    if (status === 'completed') {
      consultation.endedAt = new Date();
    }

    await consultation.save();

    return res.status(200).json({
      message: 'Consultation status updated successfully',
      consultation,
    });

  } catch (error) {
    console.error('Error updating consultation status:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
};
