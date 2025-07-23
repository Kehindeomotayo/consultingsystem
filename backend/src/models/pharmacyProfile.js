const { DataTypes } = require('sequelize');
const sequelize = require('../config/database').sequelize;
const User = require('./user');

const PharmacyProfile = sequelize.define('PharmacyProfile', {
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
    verificationDocuments: {
        type: DataTypes.STRING,
        field: 'verification_documents',
        allowNull: true
    },
    isVerified: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
        field: 'is_verified'
    },
    pharmacyName: { type: DataTypes.STRING, field: 'pharmacy_name' },
    licenseNumber: { type: DataTypes.STRING, field: 'license_number' },
    contact: DataTypes.STRING,
    address: DataTypes.TEXT,
    phone: {
        type: DataTypes.STRING,
        allowNull: true
    },
    country: {
        type: DataTypes.STRING,
        allowNull: true
    },
}, {
    tableName: 'pharmacy_profiles',
    timestamps: true
});

module.exports = PharmacyProfile;