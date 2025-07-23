const { DataTypes } = require('sequelize');
const sequelize = require('../config/database').sequelize;

const Callout = sequelize.define('Callout', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  patientId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id'
    },
    onDelete: 'CASCADE',
    field: 'patient_id'
  },
  doctorId: {
    type: DataTypes.UUID,
    allowNull: true,
    references: {
      model: 'users',
      key: 'id'
    },
    onDelete: 'CASCADE',
    field: 'doctor_id'
  },

  message: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  callOutTimeOption: {
    type: DataTypes.STRING,
    allowNull: true
  },
  status: {
    type: DataTypes.ENUM('pending', 'accepted', 'rejected'),
    defaultValue: 'pending'
  }
}, {
  tableName: 'callouts',
  timestamps: true
});

module.exports = Callout;

