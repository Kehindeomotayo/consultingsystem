const { DataTypes } = require('sequelize');
const sequelize = require('../config/database').sequelize;
const User = require('./user');
const Consultation = require('./consultation');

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
        allowNull: false,
        references: {
            model: 'consultations',
            key: 'id'
        },
        onDelete: 'CASCADE'
    },
    senderId: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
            model: 'users',
            key: 'id'
        },
        onDelete: 'CASCADE'
    },
    seenAt: {
        type: DataTypes.DATE,
        allowNull: true,
    }
}, {
    tableName: 'messages',
    timestamps: true,
    indexes: [
        { fields: ['consultationId'] },
        { fields: ['senderId'] }
    ]
});

// Associations
Message.belongsTo(User, { as: 'sender', foreignKey: 'senderId' });
Message.belongsTo(Consultation, { as: 'consultation', foreignKey: 'consultationId' });

module.exports = Message;
