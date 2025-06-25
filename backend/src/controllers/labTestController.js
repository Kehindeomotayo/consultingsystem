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
    // console.log('Incoming labId:', labId);

    const tests = await LabTest.findAll({
      where: { labId },
      order: [['createdAt', 'DESC']]
    });

    res.json(tests);
  } catch (err) {
    console.error('Error fetching lab tests by lab:', err.message, err.stack);
    res.status(500).json({
      error: 'Failed to fetch lab tests for this lab',
      detail: err.message,
      stack: err.stack
    });
  }
};


exports.updateLabTest = async (req, res) => {
  console.log('Update Lab Test Request:', req.body);
  try {
    const { testId } = req.params;
    const labTest = await LabTest.findByPk(testId);
    if (!labTest) {
      return res.status(404).json({ error: 'Lab test not found' });
    }

    // Fallback to empty string if req.body is missing or empty
    const status = req.body?.status || labTest.status;
    const notes = req.body?.notes || labTest.notes;

    labTest.status = status;
    labTest.notes = notes;

    // Handle file upload if present
    if (req.file) {
      const uploadPath = path.join('uploads', req.file.filename);
      labTest.resultFile = uploadPath;
    }

    await labTest.save();
    res.json(labTest);
  } catch (err) {
    console.error('Error updating lab test:', err);
    res.status(500).json({ error: 'Failed to update lab test' });
  }
};
