const { DataTypes } = require('sequelize');
const sequelize = require('../config/database').sequelize;
const User = require('./user');

const LabProfile = sequelize.define('LabProfile', {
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
    status: {
        type: DataTypes.ENUM('active', 'inactive'),
        defaultValue: 'active'
    },
    type: {
        type: DataTypes.STRING
    },
    labName: {
        type: DataTypes.STRING,
        field: 'lab_name'
    },
    accreditation: {
        type: DataTypes.STRING
    },
    contact: {
        type: DataTypes.STRING
    },
    phone: {
        type: DataTypes.STRING,
        allowNull: true
    },
    country: {
        type: DataTypes.STRING,
        allowNull: true
    },
    address: {
        type: DataTypes.STRING
    },
    licenceNumber: {
        type: DataTypes.STRING,
        field: 'licence_number'
    },
    servicesOffered: {
        type: DataTypes.TEXT,
        field: 'services_offered'
    },
    specializations: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    location: {
        type: DataTypes.STRING,
        allowNull: true
    },
    established: {
        type: DataTypes.STRING,
        allowNull: true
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
    }
}, {
    tableName: 'lab_profiles',
    timestamps: true
});

module.exports = LabProfile;