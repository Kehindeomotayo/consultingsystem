const { DataTypes } = require('sequelize');
const sequelize = require('../config/database').sequelize;

const Prescription = sequelize.define('Prescription', {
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
        allowNull: false,
        references: {
            model: 'users',
            key: 'id'
        },
        onDelete: 'CASCADE',
        field: 'doctor_id'
    },
    pharmacyId: {
        type: DataTypes.UUID,
        references:
        {
            model: 'users',
            key: 'id'
        },
        allowNull: true, // Initially null until assigned
        field: 'pharmacy_id'
    },
    consulationId: {
        type: DataTypes.UUID,
        allowNull: true,
        references: {
            model: 'consultations',
            key: 'id'
        },
        onDelete: 'SET NULL',
        field: 'consulation_id'
    },
    status: {
        type: DataTypes.ENUM('pending', 'ready', 'fulfilled', 'rejected'),
        defaultValue: 'pending',
    },
    medicines: {
        type: DataTypes.JSONB, // Store array of meds as JSON
        allowNull: false,
        defaultValue: [],
    },
    notes: {
        type: DataTypes.TEXT,
        allowNull: true
    }
}, {
    tableName: 'prescriptions',
    timestamps: true,
});

module.exports = Prescription;