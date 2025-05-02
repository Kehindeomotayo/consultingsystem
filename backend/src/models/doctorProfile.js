const { DataTypes } = require('sequelize');
const sequelize = require('../config/database').sequelize;
const User = require('./user');

const DoctorProfile = sequelize.define('DoctorProfile', {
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
    specialization: DataTypes.STRING,
    licenceNumber: DataTypes.STRING,
    yearsOfExperience: DataTypes.INTEGER,
    education: DataTypes.TEXT,
    hospitalAffiliation: DataTypes.STRING
}, {
    tableName: 'doctor_profiles',
    timestamps: true
});

DoctorProfile.belongsTo(User, { foreignKey: 'userId' });
User.hasOne(DoctorProfile, { foreignKey: 'userId' });

module.exports = DoctorProfile;