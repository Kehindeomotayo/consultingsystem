const { DataTypes } = require('sequelize');
const sequelize = require('../config/database').sequelize;
const User = require('./user');

const AdminProfile = sequelize.define('AdminProfile', {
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
        type: DataTypes.ENUM('patient', 'doctor', 'lab', 'pharmacy', 'admin'),
        allowNull: false,
    },
    firstName: {
        type: DataTypes.STRING,
        field: 'first_name'
    },
    lastName: {
        type: DataTypes.STRING,
        field: 'last_name'
    },
    adminType: {
        type: DataTypes.STRING,
        field: 'admin_type'
    }

}, {
    tableName: 'admin_profiles',
    timestamps: true
});

module.exports = AdminProfile;