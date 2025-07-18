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
    firstName: { type: DataTypes.STRING, field: 'first_name' },
    lastName: { type: DataTypes.STRING, field: 'last_name' },
    role: {
        type: DataTypes.ENUM('patient', 'doctor', 'lab', 'pharmacy'),
        allowNull: false
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    avatar: { type: DataTypes.STRING, allowNull: true, defaultValue: null },
    bio: { type: DataTypes.TEXT },
    dateOfBirth: { type: DataTypes.DATE, field: 'date_of_birth' },
    gender: DataTypes.STRING,
    address: DataTypes.STRING,
    phone: DataTypes.STRING,
    country: DataTypes.STRING,
    specialization: DataTypes.STRING,
    licenceNumber: { type: DataTypes.STRING, field: 'licence_number' },
    yearsOfExperience: { type: DataTypes.INTEGER, field: 'years_of_experience' },
    education: DataTypes.TEXT,
    hospitalAffiliation: { type: DataTypes.STRING, field: 'hospital_affiliation' },
    cvUrl: { type: DataTypes.STRING, field: 'cv_url', allowNull: true },
    degreeCertificateUrl: { type: DataTypes.STRING, field: 'degree_certificate_url', allowNull: true },
    backgroundCheckUrl: { type: DataTypes.STRING, field: 'background_check_url', allowNull: true },
    workReference: { type: DataTypes.STRING, field: 'work_reference', allowNull: true },

    // Reference 1
    referenceName1: { type: DataTypes.STRING, field: 'reference_name_1', allowNull: true },
    referenceEmail1: { type: DataTypes.STRING, field: 'reference_email_1', allowNull: true },
    referenceHospital1: { type: DataTypes.STRING, field: 'reference_hospital_1', allowNull: true },
    referencePhone1: { type: DataTypes.STRING, field: 'reference_phone_1', allowNull: true },

    // Reference 2
    referenceName2: { type: DataTypes.STRING, field: 'reference_name_2', allowNull: true },
    referenceEmail2: { type: DataTypes.STRING, field: 'reference_email_2', allowNull: true },
    referenceHospital2: { type: DataTypes.STRING, field: 'reference_hospital_2', allowNull: true },
    referencePhone2: { type: DataTypes.STRING, field: 'reference_phone_2', allowNull: true },

    // Bank Details
    bankName: {
        type: DataTypes.STRING,
        field: 'bank_name',
        allowNull: true
    },
    bankCode: {
        type: DataTypes.STRING,
        field: 'bank_code',
        allowNull: true
    },
    accountName: {
        type: DataTypes.STRING,
        field: 'account_name',
        allowNull: true
    },
    accountNumber: {
        type: DataTypes.STRING,
        field: 'account_number',
        allowNull: true
    },
    accountType: {
        type: DataTypes.STRING,
        field: 'account_type',
        allowNull: true
    },
    bankCountry: {
        type: DataTypes.STRING,
        field: 'bank_country',
        allowNull: true
    },
    swiftCode: {
        type: DataTypes.STRING,
        field: 'swift_code',
        allowNull: true
    },

    isVerified: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
        field: 'is_verified'
    }
}, {
    tableName: 'doctor_profiles',
    timestamps: true
});

module.exports = DoctorProfile;