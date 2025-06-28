const { DataTypes } = require('sequelize');
const sequelize = require('../config/database').sequelize;

// Import related models
const DoctorProfile = require('./doctorProfile');
const PatientProfile = require('./patientProfile');
const LabProfile = require('./labProfile');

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
    allowNull: true,
  }
}, {
  tableName: 'lab_tests',
  timestamps: true,
});

LabTest.belongsTo(DoctorProfile, {
  foreignKey: 'doctorId',
  targetKey: 'userId',
  as: 'doctorProfile'
});

LabTest.belongsTo(PatientProfile, {
  foreignKey: 'patientId',
  targetKey: 'userId',
  as: 'patientProfile'
});

LabTest.belongsTo(LabProfile, {
  foreignKey: 'labId',
  targetKey: 'userId',
  as: 'labProfile'
});

module.exports = LabTest;
