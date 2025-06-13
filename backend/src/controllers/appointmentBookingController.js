const { v4: uuidv4 } = require('uuid');
const Consultation = require('../models/consultation');

exports.bookAppointment = async (req, res) => {
  try {
    const {
      doctorId,
      doctorUserId,
      doctorName, 
      appointmentDateTime,
      timeRange,
    } = req.body;

    const user = req.user; 

    if (!user || !user.id) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    if (!doctorUserId || !appointmentDateTime || !timeRange) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const newConsultation = await Consultation.create({
      patientId: user.id,
      doctorId: doctorUserId,
      type: 'text',
      status: 'pending',
      scheduledAt: new Date(appointmentDateTime),
      notes: `Scheduled time range: ${timeRange}`
    });

    return res.status(201).json({
      message: '✅ Appointment booked successfully',
      consultation: newConsultation
    });
  } catch (error) {
    console.error('Error booking appointment:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
