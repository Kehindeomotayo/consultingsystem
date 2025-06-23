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
    allowNull: false
  },
  doctorId: {
    type: DataTypes.UUID,
    allowNull: false
  },
  labId: {
    type: DataTypes.UUID,
    allowNull: false
  },
  tests: {
    type: DataTypes.ARRAY(DataTypes.STRING), // e.g., ["CBC", "X-Ray"]
    allowNull: false
  },
  notes: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  status: {
    type: DataTypes.ENUM('pending', 'in_progress', 'completed'),
    defaultValue: 'pending'
  }
}, {
  tableName: 'lab_tests',
  timestamps: true
});

module.exports = LabTest;
