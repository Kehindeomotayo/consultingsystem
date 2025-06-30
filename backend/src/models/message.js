const { DataTypes } = require('sequelize');
const sequelize = require('../config/database').sequelize;

const Message = sequelize.define('Message', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
    },
    content: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    consultationId: {
        type: DataTypes.UUID,
        allowNull: true,
        references: {
            model: 'consultations',
            key: 'id'
        },
        onDelete: 'CASCADE',
        field: 'consultation_id'
    },
    ticketId: {
        type: DataTypes.UUID,
        allowNull: true,
        references: {
            model: 'support_tickets',
            key: 'id'
        },
        onDelete: 'CASCADE',
        field: 'ticket_id'
    },
    senderId: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
            model: 'users',
            key: 'id'
        },
        onDelete: 'CASCADE',
        field: 'sender_id'
    },
    seenAt: {
        type: DataTypes.DATE,
        allowNull: true,
        field: 'seen_at'
    }
}, {
    tableName: 'messages',
    timestamps: true,
    indexes: [
        { fields: ['consultation_id'] },
        { fields: ['sender_id'] }
    ]
});

module.exports = Message;
