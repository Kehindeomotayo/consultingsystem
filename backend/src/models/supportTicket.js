// models/supportTicket.js
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database').sequelize;

const SupportTicket = sequelize.define('SupportTicket', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
    },
    userId: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
            model: 'users',
            key: 'id'
        },
        field: 'user_id'
    },
    agentId: {
        type: DataTypes.UUID,
        allowNull: true,
        references: {
            model: 'users',
            key: 'id'
        },
        field: 'agent_id'
    },
    consultationId: {
        type: DataTypes.UUID,
        allowNull: true,
        references: {
            model: 'consultations',
            key: 'id'
        },
        field: 'consultation_id'
    },
    subject: {
        type: DataTypes.STRING(200),
        allowNull: false
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    priority: {
        type: DataTypes.ENUM('low', 'medium', 'high', 'urgent'),
        defaultValue: 'medium'
    },
    status: {
        type: DataTypes.ENUM('open', 'assigned', 'in_progress', 'resolved', 'closed'),
        defaultValue: 'open'
    },
    category: {
        type: DataTypes.ENUM('technical', 'billing', 'account', 'general'),
        defaultValue: 'general'
    },
    resolvedAt: {
        type: DataTypes.DATE,
        allowNull: true,
        field: 'resolved_at'
    },
    closedAt: {
        type: DataTypes.DATE,
        allowNull: true,
        field: 'closed_at'
    }
}, {
    tableName: 'support_tickets',
    timestamps: true,
    indexes: [
        { fields: ['user_id'] },
        { fields: ['agent_id'] },
        { fields: ['status'] },
        { fields: ['priority'] }
    ]
});

module.exports = SupportTicket;