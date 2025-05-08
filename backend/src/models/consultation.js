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
        onDelete: 'CASCADE'
    },
    doctorId: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
            model: 'users',
            key: 'id'
        },
        onDelete: 'CASCADE'
    },
    type: {
        type: DataTypes.ENUM('text', 'video'),
        allowNull: false,
    },
    status: {
        type: DataTypes.ENUM('active', 'archived'),
        defaultValue: 'active'
    },
    scheduledAt: DataTypes.DATE,
    startedAt: DataTypes.DATE,
    endedAt: DataTypes.DATE,
    notes: DataTypes.TEXT,
}, {
    tableName: 'consultations',
    timestamps: true,
    indexes: [
        { fields: ['patientId'] },
        { fields: ['doctorId'] },
        { fields: ['status'] }
    ]
});

module.exports = Consultation;