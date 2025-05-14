const jwt = require('jsonwebtoken');
const User = require('../models/user');
const PatientProfile = require('../models/patientProfile');
const DoctorProfile = require('../models/doctorProfile');
const LabProfile = require('../models/labProfile');
const PharmacyProfile = require('../models/pharmacyProfile');
const { sequelize } = require('../config/database');
const bcrypt = require('bcryptjs')
const crypto = require('crypto');
const { Op } = require('sequelize');
const sendEmail = require('../utils/sendEmail');

const signToken = user => {
    return jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN
    });
};

exports.signup = async (req, res, next) => {
    const transaction = await sequelize.transaction();
    const { email, password, role, firstName, lastName } = req?.body;

    if (!email || !password || !role) {
        return res.status(400).json({status: 'error', Email :'password, and role are required.' });
    }

    const validRoles = ['patient', 'doctor', 'lab', 'pharmacy'];
    if (!validRoles.includes(role)) {
        return res.status(400).json({ error: 'Invalid role specified.' });
    }

    try {

        const existing = await User.findOne({ where: { email } });
        if (existing) return res.status(400).json({ error: 'Email already in use' });

        // Generate verification code
        const verificationCode = crypto.randomInt(100000, 999999).toString();
        const verificationCodeExpires = new Date(Date.now() + 30 * 60 * 1000); // 30 minutes from now

        const passwordHash = await bcrypt.hash(password, 12);

        const newUser = await User.create({
            email,
            passwordHash,
            role,
            verificationCode,
            verificationCodeExpires,
            firstName,
            lastName
        }, { transaction });

        const emailHtml = `
             <div>
                <h2>Hello ${firstName},</h2>
                <p>Thank you for registering with us. Please use the following verification code to complete your registration:</p>
                <h3 style="font-size: 24px; letter-spacing: 2px;">${verificationCode}</h3>
                <p>This code will expire in 30 minutes.</p>
                <p>If you didn't request this, please ignore this email.</p>
            </div>
            
        `

        await sendEmail(email, 'Verify Your Email Address', emailHtml);

        await transaction.commit();

        res.status(201).json({
            status: 'success',
            message: 'User created successfully. Please check your email for verification code.',
            data: {
                user: {
                    id: newUser.id,
                    email: newUser.email,
                    role: newUser.role,
                    firstName: newUser.firstName,
                    lastName: newUser.lastName
                }
            }
        });
    } catch (error) {
        await transaction.rollback();
        console.log(error)
        next(error);
    }
};

exports.verifyEmail = async (req, res, next) => {
    const transaction = await sequelize.transaction();
    const { email, verificationCode } = req.body;
    if (!email || !verificationCode) {
        return res.status(400).json({ error: 'Email and verification code are required.' });
    }
    try {
        const user = await User.findOne({
            where: {
                email,
                verificationCode,
                verificationCodeExpires: {
                    [Op.gt]: new Date() // Check if the code is still valid
                }
            }
        });
        if (!user) {
            return res.status(400).json({ error: 'Invalid verification code or email.' });
        }
        // Update user to verified
        await user.update({ isVerified: true, verificationCode: null, verificationCodeExpires: null }, { transaction });

        let profile;
        switch (user.role) {
            case 'patient':
                profile = await PatientProfile.create({
                    userId: user.id,
                    firstName: user.firstName,
                    lastName: user.lastName
                }, { transaction });
                break;

            case 'doctor':
                profile = await DoctorProfile.create({
                    firstName: user.firstName,
                    lastName: user.lastName,
                    userId: user.id
                }, { transaction });
                break;

            case 'lab':
                profile = await LabProfile.create({
                    userId: user.id,
                }, { transaction });
                break;

            case 'pharmacy':
                profile = await PharmacyProfile.create({
                    userId: user.id
                }, { transaction });
                break;

            default:
                throw new Error('Invalid role specified');
        }

        await transaction.commit();

        const token = signToken(user);

        const payload = {
            id: user.id,
            email: user.email,
            role: user.role,
            profile: profile
        }

        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: 60 * 60 * 24 // 1 day
        });

        res.status(200).json({
            status: 'success',
            token,
            user: payload

        });
    } catch (error) {
        await transaction.rollback();
        console.log(error)
        next(error);
    }
};

exports.resendVerificationCode = async (req, res, next) => {
    const { email } = req.body;

    try {
        const user = await User.findOne({ where: { email, isVerified: false } });
        if (!user) {
            return res.status(400).json({ error: 'User not found or already verified' });
        }

        // Generate new verification code
        const verificationCode = crypto.randomInt(100000, 999999).toString();
        const verificationCodeExpires = new Date(Date.now() + 30 * 60 * 1000);

        await user.update({
            verificationCode,
            verificationCodeExpires
        });

        const emailHtml = `
             <div>
                <h2>Hello ${user.firstName},</h2>
                <p>Thank you for registering with us. Please use the following verification code to complete your registration:</p>
                <h3 style="font-size: 24px; letter-spacing: 2px;">${verificationCode}</h3>
                <p>This code will expire in 30 minutes.</p>
                <p>If you didn't request this, please ignore this email.</p>
            </div>
            
        `

        await sendEmail(email, 'Verify Your Email Address', emailHtml);

        res.status(200).json({
            status: 'success',
            message: 'New verification code sent'
        });

    } catch (error) {
        next(error);
    }
};

exports.login = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ error: 'Please provide email and password!' });
        }

        const user = await User.findOne({
            where: { email },
            include: [
                {
                    association: 'patientProfile',
                    attributes: { exclude: ['createdAt', 'updatedAt'] },
                    required: false
                },
                {
                    association: 'doctorProfile',
                    attributes: { exclude: ['createdAt', 'updatedAt'] },
                    required: false
                }
                // {
                //     association: 'labProfile',
                //     attributes: { exclude: ['createdAt', 'updatedAt'] },
                //     required: false
                // },
                // {
                //     association: 'pharmacyProfile',
                //     attributes: { exclude: ['createdAt', 'updatedAt'] },
                //     required: false
                // }
            ]
        });

        if (!user || !(await user.correctPassword(password, user.passwordHash))) {
            return res.status(400).json({ error: 'Incorrect email or password' });
        }

        if (!user.isVerified) {
            return res.status(401).json({ error: "Please verify your email to login" });
        }

        const token = signToken(user);

        const payload = {
            id: user.id,
            email: user.email,
            role: user.role,
            profile: user.role === 'patient' ? user.patientProfile : user.doctorProfile
        }

        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: 60 * 60 * 24 // 1 day
        });

        res.status(200).json({
            status: 'success',
            token,
            user: payload

        });
    } catch (error) {
        console.log(error)
        next(error)
    }
}
