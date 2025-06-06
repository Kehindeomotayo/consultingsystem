const { DataTypes } = require('sequelize');
const sequelize = require('../config/database').sequelize;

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
        onDelete: 'CASCADE',
        field: 'user_id'
    },
    firstName: {
        type: DataTypes.STRING,
        field: 'first_name'
    },
    lastName: {
        type: DataTypes.STRING,
        field: 'last_name'
    },
    role: {
        type: DataTypes.ENUM('patient', 'doctor', 'lab', 'pharmacy'),
        allowNull: false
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
    bio: {
        type: DataTypes.TEXT
    },
    dateOfBirth: { type: DataTypes.DATE, field: 'date_of_birth' },
    gender: DataTypes.STRING,
    address: DataTypes.STRING,
    phone: DataTypes.STRING,
    specialization: DataTypes.STRING,
    licenceNumber: { type: DataTypes.STRING, field: 'licence_number' },
    yearsOfExperience: { type: DataTypes.INTEGER, field: 'years_of_experience' },
    education: DataTypes.TEXT,
    hospitalAffiliation: { type: DataTypes.STRING, field: 'hospital_affiliation' },
    cvUrl: { 
        type: DataTypes.STRING,
        field: 'cv_url',
        allowNull: true,
    },
    isVerified: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
        field: 'is_verified'
    },
    degreeCertificateUrl: {
        type: DataTypes.STRING,
        field: 'degree_certificate_url',
        allowNull: true,
    },
}, {
    tableName: 'doctor_profiles',
    timestamps: true
});

module.exports = DoctorProfile;