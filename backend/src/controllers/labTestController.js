const path = require('path');
const LabTest = require('../models/LabTest');
const DoctorProfile = require('../models/doctorProfile');
const PatientProfile = require('../models/patientProfile');
const LabProfile = require('../models/labProfile');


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
      order: [['createdAt', 'DESC']],
      include: [
        {
          model: DoctorProfile,
          as: 'doctorProfile',
          attributes: ['firstName', 'lastName', 'avatar', 'email']
        },
        {
          model: LabProfile,
          as: 'labProfile',
          attributes: ['labName', 'avatar', 'email']
        },
        {
          model: PatientProfile,
          as: 'patientProfile',
          attributes: ['firstName', 'lastName', 'avatar', 'email']
        }
      ]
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
      order: [['createdAt', 'DESC']],
      include: [
        {
          model: DoctorProfile,
          as: 'doctorProfile',
          attributes: ['firstName', 'lastName', 'avatar', 'email']
        },
        {
          model: PatientProfile,
          as: 'patientProfile',
          attributes: ['firstName', 'lastName', 'avatar', 'email']
        },
        {
          model: LabProfile,
          as: 'labProfile',
          attributes: ['labName', 'avatar', 'email']
        }
      ]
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

    const status = req.body?.status || labTest.status;
    const notes = req.body?.notes || labTest.notes;

    labTest.status = status;
    labTest.notes = notes;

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
