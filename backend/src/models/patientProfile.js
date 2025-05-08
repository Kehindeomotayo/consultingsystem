const { DataTypes } = require('sequelize');
const sequelize = require('../config/database').sequelize;
const User = require('./user');

const PatientProfile = sequelize.define('PatientProfile', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
    },
    userId: {
        type: DataTypes.UUID,
        allowNull: false,
        unique: true,
        references: {
            model: 'users',
            key: 'id',
        },
        onDelete: 'CASCADE'
    },
    dateOfBirth: DataTypes.DATE,
    gender: DataTypes.STRING,
    address: DataTypes.STRING,
    phone: DataTypes.STRING,
    bloodType: { type: DataTypes.ENUM('A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-') },
    height: { type: DataTypes.DECIMAL(5, 2) },
    weight: { type: DataTypes.DECIMAL(5, 2) },
    allergies: { type: DataTypes.TEXT },
    medicalHistory: { type: DataTypes.TEXT }
}, {
    tableName: 'patient_profiles',
    timestamps: true
});

PatientProfile.belongsTo(User, { foreignKey: 'userId' });
User.hasOne(PatientProfile, { foreignKey: 'userId' });

module.exports = PatientProfile;