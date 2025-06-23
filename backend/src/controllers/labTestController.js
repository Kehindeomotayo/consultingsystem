const LabTest = require('../models/LabTest');

exports.createLabTest = async (req, res) => {
  try {
    const { patientId, doctorId, labId, tests, notes } = req.body;

    const newTest = await LabTest.create({
      patientId,
      doctorId,
      labId,
      tests,
      notes,
    });

    res.status(201).json(newTest);
    // console.log(req.body);
    // console.log('Lab test created successfully:', newTest);
    
  } catch (err) {
    console.error('Error creating lab test:', err);
    res.status(500).json({ error: 'Failed to create lab test' });
  }
};

exports.getLabTestsByPatient = async (req, res) => {
  try {
    const { patientId } = req.params;

    const tests = await LabTest.findAll({
      where: { patientId },
      order: [['createdAt', 'DESC']]
    });

    res.json(tests);
  } catch (err) {
    console.error('Error fetching patient lab tests:', err);
    res.status(500).json({ error: 'Failed to fetch lab tests' });
  }
};

exports.getLabTestsByLab = async (req, res) => {
  try {
    const { labId } = req.params;

    const tests = await LabTest.findAll({
      where: { labId },
      order: [['createdAt', 'DESC']]
    });

    res.json(tests);
  } catch (err) {
    console.error('Error fetching lab tests by lab:', err);
    res.status(500).json({ error: 'Failed to fetch lab tests for this lab' });
  }
};
