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
        onDelete: 'CASCADE'
    },
    pharmacyName: DataTypes.STRING,
    licenseNumber: DataTypes.STRING,
    contact: DataTypes.STRING,
    address: DataTypes.TEXT,
}, {
    tableName: 'pharmacy_profiles',
    timestamps: true
});

PharmacyProfile.belongsTo(User, { foreignKey: 'userId' });
User.hasOne(PharmacyProfile, { foreignKey: 'userId' });

module.exports = PharmacyProfile;