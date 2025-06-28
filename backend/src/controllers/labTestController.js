const path = require('path');
const fs = require('fs');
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
      const resultDir = path.join(__dirname, '../uploads/results');
      if (!fs.existsSync(resultDir)) {
        fs.mkdirSync(resultDir, { recursive: true });
      }

      if (labTest.resultFile) {
        const oldPath = path.join(__dirname, '../', labTest.resultFile);
        if (fs.existsSync(oldPath)) {
          fs.unlinkSync(oldPath);
        }
      }

      // Move file to results directory
      const fileName = req.file.filename;
      const destPath = path.join(resultDir, fileName);
      const tempPath = req.file.path || path.join(__dirname, '../uploads', fileName);

      if (fs.existsSync(tempPath)) {
        fs.renameSync(tempPath, destPath);
      }

      // Save relative path to serve to frontend
      labTest.resultFile = `/uploads/results/${fileName}`;
    }

    await labTest.save();
    res.json(labTest);
  } catch (err) {
    console.error('Error updating lab test:', err);
    res.status(500).json({ error: 'Failed to update lab test' });
  }
};

// Count stats for lab
exports.getLabTestStatsByLab = async (req, res) => {
  const { labId } = req.params;

  try {
    const total = await LabTest.count({ where: { labId } });
    const pending = await LabTest.count({ where: { labId, status: 'pending' } });
    const inProgress = await LabTest.count({ where: { labId, status: 'in_progress' } });
    const completed = await LabTest.count({ where: { labId, status: 'completed' } });

    res.json({ total, pending, inProgress, completed });
  } catch (err) {
    console.error('Error fetching lab stats:', err);
    res.status(500).json({ error: 'Failed to fetch lab test stats for lab' });
  }
};

// Count stats for doctor
exports.getLabTestStatsByDoctor = async (req, res) => {
  const { doctorId } = req.params;

  try {
    const total = await LabTest.count({ where: { doctorId } });
    const pending = await LabTest.count({ where: { doctorId, status: 'pending' } });
    const inProgress = await LabTest.count({ where: { doctorId, status: 'in_progress' } });
    const completed = await LabTest.count({ where: { doctorId, status: 'completed' } });

    res.json({ total, pending, inProgress, completed });
  } catch (err) {
    console.error('Error fetching doctor stats:', err);
    res.status(500).json({ error: 'Failed to fetch lab test stats for doctor' });
  }
};

// Count stats for patient
exports.getLabTestStatsByPatient = async (req, res) => {
  const { patientId } = req.params;

  try {
    const total = await LabTest.count({ where: { patientId } });
    const pending = await LabTest.count({ where: { patientId, status: 'pending' } });
    const inProgress = await LabTest.count({ where: { patientId, status: 'in_progress' } });
    const completed = await LabTest.count({ where: { patientId, status: 'completed' } });

    res.json({ total, pending, inProgress, completed });
  } catch (err) {
    console.error('Error fetching patient stats:', err);
    res.status(500).json({ error: 'Failed to fetch lab test stats for patient' });
  }
};
