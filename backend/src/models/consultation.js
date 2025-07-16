const { DataTypes } = require('sequelize');
const sequelize = require('../config/database').sequelize;

const Consultation = sequelize.define('Consultation', {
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
        allowNull: true,    // Doctor can be null for general consultations
        references: {
            model: 'users',
            key: 'id'
        },
        onDelete: 'CASCADE',
        field: 'doctor_id'
    },
    type: {
        type: DataTypes.ENUM('text', 'video', 'support', 'referal'),
        allowNull: false,
    },
    status: {
        type: DataTypes.ENUM('active', 'archived', 'pending', 'completed'),
        defaultValue: 'pending'
    },
    scheduledAt: {
        type: DataTypes.DATE,
        field: 'scheduled_at'
    },
    startedAt: {
        type: DataTypes.DATE,
        field: 'started_at'
    },
    supportTicketId: {
        type: DataTypes.UUID,
        allowNull: true,
        references: {
            model: 'support_tickets',
            key: 'id'
        },
    },
    endedAt: {
        type: DataTypes.DATE,
        field: 'ended_at'
    },
    notes: DataTypes.TEXT,

    // Doctor Call Out
    calloutMessage: {
        type: DataTypes.TEXT,
        allowNull: true,
        field: 'callout_message',
    },
    calloutStatus: {
        type: DataTypes.ENUM('pending', 'accepted', 'declined'),
        allowNull: true,
        defaultValue: 'pending',
        field: 'callout_status',
    },
    calloutTimeOption: {
        type: DataTypes.STRING,
        allowNull: true
    },


}, {
    tableName: 'consultations',
    timestamps: true,
    indexes: [
        { fields: ['patient_id'] },
        { fields: ['doctor_id'] },
        { fields: ['status'] }
    ]
});

module.exports = Consultation;