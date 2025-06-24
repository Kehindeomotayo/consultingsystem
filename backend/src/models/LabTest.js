// models/LabTest.js
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database').sequelize;

const LabTest = sequelize.define('LabTest', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  patientId: {
    type: DataTypes.UUID,
    allowNull: false,
  },
  doctorId: {
    type: DataTypes.UUID,
    allowNull: false,
  },
  labId: {
    type: DataTypes.UUID,
    allowNull: false,
  },
  tests: {
    type: DataTypes.ARRAY(DataTypes.STRING),
    allowNull: false,
  },
  notes: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  status: {
    type: DataTypes.ENUM('pending', 'in_progress', 'completed', 'rejected'),
    defaultValue: 'pending',
  },
  resultFile: {
    type: DataTypes.STRING,
    allowNull: true, // file is optional
  },
}, {
  tableName: 'lab_tests',
  timestamps: true,
});

module.exports = LabTest;
