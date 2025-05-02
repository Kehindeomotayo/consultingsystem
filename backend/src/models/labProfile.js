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
        onDelete: 'CASCADE'
    },
    labName: DataTypes.STRING,
    accreditation: DataTypes.STRING,
    contact: DataTypes.STRING,
    servicesOffered: DataTypes.TEXT,
}, {
    tableName: 'lab_profiles',
    timestamps: true
});

LabProfile.belongsTo(User, { foreignKey: 'userId' });
User.hasOne(LabProfile, { foreignKey: 'userId' });

module.exports = LabProfile;