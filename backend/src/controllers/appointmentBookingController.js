const { v4: uuidv4 } = require('uuid');
const Consultation = require('../models/consultation');
const { sendNotification } = require('./notificationController');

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

    // Send notification to the doctor

    await sendNotification(doctorUserId, {
      type: 'message',
      title: 'New Appointment Booking',
      message: `You have a new appointment booked with ${user.email} on ${newConsultation.scheduledAt.toLocaleString()}.`
    });
    // Send notification to the patient
    const userpatient = user.id;
    await sendNotification(userpatient, {
      type: 'message',
      title: 'Appointment Confirmation',
      message: `Your appointment with Dr. ${doctorName} has been successfully booked for ${newConsultation.scheduledAt.toLocaleString()}.`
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
// Fetch consultations scheduled for a specific doctor
exports.getScheduledDoctorConsultations = async (req, res) => {
  try {
    const doctorId = req.user?.id;

    if (!doctorId) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const consultations = await Consultation.findAll({
      where: {
        doctorId,
        scheduledAt: { [require('sequelize').Op.ne]: null }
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

    res.status(200).json({ consultations });
  } catch (error) {
    console.error('Error fetching doctor consultations:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Fetch consultations scheduled for a specific patient
exports.getScheduledPatientConsultations = async (req, res) => {
  try {
    const patientId = req.user?.id;

    if (!patientId) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const consultations = await Consultation.findAll({
      where: {
        patientId,
        scheduledAt: { [require('sequelize').Op.ne]: null }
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

    res.status(200).json({ consultations });
  } catch (error) {
    console.error('Error fetching patient consultations:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
