const Consultation = require('../models/consultation');
const User = require('../models/user');

exports.referPatient = async (req, res) => {
  const { patientId } = req.params;
  const { referredDoctorId, referredById } = req.body;

  if (!referredDoctorId || !referredById) {
    return res.status(400).json({ error: 'Missing doctor IDs in referral' });
  }

  const todaydate = () => {
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    return now;
  };

  try {
    // Fetch referring doctor info
    const referringDoctor = await User.findByPk(referredById);

    if (!referringDoctor) {
      return res.status(404).json({ error: 'Referring doctor not found' });
    }

    const fullName = `${referringDoctor.firstName || ''} ${referringDoctor.lastName || ''}`.trim();

    await Consultation.create({
      patientId,
      doctorId: referredDoctorId,
      type: 'referal',
      status: 'pending',
      scheduledAt: new Date(todaydate()),
      notes: `Referred by Dr. ${fullName}`,
    });

    return res.status(200).json({ message: 'Referral successful' });
  } catch (error) {
    console.error('Error referring patient:', error);
    res.status(500).json({ error: 'Referral failed' });
  }
};
