const LabProfile = require('../models/labProfile');
const User = require('../models/user');

exports.getLabs = async (req, res) => {
  try {
    const labs = await LabProfile.findAll({
      where: { isVerified: true }
    });
    res.json(labs);
  } catch (err) {
    console.error('Error fetching labs:', err);
    res.status(500).json({ error: 'Failed to fetch labs' });
  }
};
