const { Availability } = require('../models/availability');
const Consultation  = require('../models/consultation');
const { Op } = require('sequelize');
const { sendNotification } = require('./notificationController');

exports.setAvailability = async (req, res) => {
    const { doctorId, date, timeSlots } = req.body;

    console.log('Received data:', req.body);

    if (!doctorId || !date || !Array.isArray(timeSlots) || timeSlots.length === 0) {
        return res.status(400).json({ error: 'Invalid doctorId, date, or timeSlots' });
    }

    try {
       
        await Availability.destroy({ where: { doctorId, date } });

       
        const records = timeSlots.map((time) => ({ doctorId, date, time }));
        await Availability.bulkCreate(records);

        await sendNotification(doctorId, {
            type: 'message',
            title: 'Availability Updated',
            message: `Your availability for ${date} has been updated.`
        });
        
        return res.status(201).json({ success: true, message: 'Availability saved' });
    } catch (error) {
        console.error('Error saving availability:', error);
        return res.status(500).json({ error: 'Internal server error' });
    }
};



exports.getFreeSlots = async (req, res) => {
    const { doctorId, date } = req.query;

    if (!doctorId || !date) {
        return res.status(400).json({ error: 'doctorId and date are required' });
    }

    try {
        const availableSlots = await Availability.findAll({
            where: { doctorId, date },
            attributes: ['time'],
        });

        const allTimes = availableSlots.map((slot) => slot.time);
        const bookedConsultations = await Consultation.findAll({
            where: {
                doctorId,
                scheduledAt: {
                    [Op.gte]: new Date(`${date}T00:00:00Z`),
                    [Op.lt]: new Date(`${date}T23:59:59Z`)
                },
            },
            attributes: ['scheduledAt'],
        });

        const bookedTimes = bookedConsultations.map((c) => {
            const hourMinute = new Date(c.scheduledAt).toTimeString().slice(0, 5);
            return hourMinute;
        });

        const freeSlots = allTimes.filter((time) => !bookedTimes.includes(time));

        res.status(200).json({ date, freeSlots });
    } catch (error) {
        console.error('Error fetching free slots:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};