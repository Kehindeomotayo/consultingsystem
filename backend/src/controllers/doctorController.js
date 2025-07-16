const DoctorProfile = require('../models/doctorProfile');
const User = require('../models/user');

exports.allDoctors = async (req, res) => {
    try {
        const doctors = await DoctorProfile.findAll({
            where: { isVerified: true },
            include: {
                model: User,
                attributes: ['id', 'email', 'role'],
                where: { role: 'doctor' }
            }
        });
        res.json(doctors);
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: 'Failed to fetch doctors' });
    }
}

exports.singleDoctor = async (req, res) => {
    const { id } = req.params;
    try {
        const doctor = await DoctorProfile.findOne({
            where: { userId: id },
            include: {
                model: User,
                attributes: ['id', 'email', 'role'],
                where: { role: 'doctor' }
            }
        });
        if (!doctor) {
            return res.status(404).json({ error: 'Doctor not found' });
        }
        res.json(doctor);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch doctor' });
    }
}