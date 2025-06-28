const { DataTypes } = require('sequelize');
const sequelize = require('../config/database').sequelize;

const Availability = sequelize.define('Availability', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  doctorId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id'
    },
    onDelete: 'CASCADE',
    field: 'doctor_id'
  },
  date: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  time: {
    type: DataTypes.STRING,
    allowNull: false,
  }
}, {
  tableName: 'availabilities',
  timestamps: true,
  indexes: [
    {
      unique: true,
      fields: ['doctor_id', 'date', 'time'],
    }
  ]
});

module.exports = { Availability };

