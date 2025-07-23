const { DataTypes } = require('sequelize');
const bcrypt = require('bcryptjs');
const { TokenExpiredError } = require('jsonwebtoken');
const sequelize = require('../config/database').sequelize;

const User = sequelize.define('User', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
            isEmail: true
        }
    },
    passwordHash: {
        type: DataTypes.STRING,
        allowNull: false,
        field: 'password_hash'
    },
    passwordResetToken: {
        type: DataTypes.STRING,
        field: 'password_reset_token'
    },
    passwordResetExpires: {
        type: DataTypes.DATE,
        field: 'password_reset_expires'
    },
    firstName: {
        type: DataTypes.STRING,
        field: 'first_name'
    },
    lastName: {
        type: DataTypes.STRING,
        field: 'last_name'
    },
    phone: {
        type: DataTypes.STRING,
        allowNull: true
    },
    country: {
        type: DataTypes.STRING,
        allowNull: true
    },
    role: {
        type: DataTypes.ENUM('patient', 'doctor', 'lab', 'pharmacy', 'admin'),
        allowNull: false
    },
    isAdmin: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
        field: 'is_admin'
    },
    adminPrivileges: {
        type: DataTypes.ARRAY(DataTypes.STRING),
        defaultValue: [],
        field: 'admin_privileges'
    },
    status: {
        type: DataTypes.ENUM('active', 'inactive', 'pending'),
        defaultValue: 'active'
    },
    token: {
        type: DataTypes.STRING,
        allowNull: true
    },
    verificationCode: {
        type: DataTypes.STRING,
        field: 'verification_code'
    },
    verificationCodeExpires: {
        type: DataTypes.DATE,
        field: 'verification_code_expires'
    },
    isVerified: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
        field: 'is_verified'
    },
    createdAt: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
        field: 'created_at'
    },
    licenceNumber: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'licence_number'
    },
    labName: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'lab_name'
    },
    pharmacyName: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'pharmacy_name'
    },

}, {
    tableName: 'users',
    timestamps: true,
    underscored: true,
    hooks: {
    }
});

// Instance method for password verification
User.prototype.correctPassword = async function (candidatePassword, userPassword) {
    return await bcrypt.compare(candidatePassword, userPassword);
};

module.exports = User;