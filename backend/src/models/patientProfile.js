const { DataTypes } = require('sequelize');
const sequelize = require('../config/database').sequelize;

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
        onDelete: 'CASCADE',
        field: 'user_id'
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    avatar: {
        type: DataTypes.STRING, // Stores the file path or URL
        allowNull: true,
        defaultValue: null
    },
    role: {
        type: DataTypes.ENUM('patient', 'doctor', 'lab', 'pharmacy'),
        allowNull: false
    },
    firstName: { type: DataTypes.STRING, field: 'first_name' },
    lastName: { type: DataTypes.STRING, field: 'last_name' },
    middleName: { type: DataTypes.STRING, field: 'middle_name' },
    dateOfBirth: { type: DataTypes.DATE, field: 'date_of_birth' },
    gender: DataTypes.STRING,
    address: DataTypes.STRING,
    phone: DataTypes.STRING,
    bloodType: { type: DataTypes.ENUM('A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'), field: 'blood_type' },
    height: { type: DataTypes.DECIMAL(5, 2) },
    weight: { type: DataTypes.DECIMAL(5, 2) },
    allergies: { type: DataTypes.TEXT },
    medicalHistory: { type: DataTypes.TEXT, field: 'medical_history' }
}, {
    tableName: 'patient_profiles',
    timestamps: true
});

module.exports = PatientProfile;