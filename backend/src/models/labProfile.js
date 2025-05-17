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
        type: DataTypes.ENUM('patient', 'doctor', 'lab', 'pharmacy'),
        allowNull: false
    },
    labName: { type: DataTypes.STRING, field: 'lab_name' },
    accreditation: DataTypes.STRING,
    contact: DataTypes.STRING,
    servicesOffered: { type: DataTypes.TEXT, field: 'services_offered' }
}, {
    tableName: 'lab_profiles',
    timestamps: true
});

LabProfile.belongsTo(User, { foreignKey: 'userId' });
User.hasOne(LabProfile, { foreignKey: 'userId' });

module.exports = LabProfile;