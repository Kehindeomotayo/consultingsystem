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
        return res.status(400).json({ status: 'error', message: 'password, and role are required.' });
    }

    const validRoles = ['patient', 'doctor', 'lab', 'pharmacy'];
    if (!validRoles.includes(role)) {
        return res.status(400).json({ status: 'error', message: 'Invalid role specified.' });
    }

    try {

        const existing = await User.findOne({ where: { email } });
        if (existing) return res.status(400).json({ status: 'error', message: 'Email already in use' });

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

        await sendEmail({
            email: email,
            subject: 'Email Verification Code',
            template: 'confirmEmail',
            variables: {
                firstName: firstName,
                verificationCode: verificationCode
            }
        });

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

// controllers/authController.js
exports.registerAdmin = async (req, res) => {
    // Verify current user is admin
    if (!req.user.isAdmin) {
        return res.status(403).json({ error: 'Unauthorized' });
    }

    try {
        const { email, password, name, privileges } = req.body;

        // Check if admin exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {// controllers/authController.js
            exports.registerAdmin = async (req, res) => {
              // Verify current user is admin
              if (!req.user.isAdmin) {
                return res.status(403).json({ error: 'Unauthorized' });
              }
            
              try {
                const { email, password, name, privileges } = req.body;
                
                // Check if admin exists
                const existingUser = await User.findOne({ email });
                if (existingUser) {
                  return res.status(400).json({ error: 'Email already in use' });
                }
            
                // Create admin user
                const admin = await User.create({
                  email,
                  password: await bcrypt.hash(password, 12),
                  name,
                  role: 'admin',
                  isAdmin: true,
                  adminPrivileges: privileges || []
                });
            
                res.status(201).json({
                  message: 'Admin created successfully',
                  user: {
                    id: admin._id,
                    email: admin.email,
                    name: admin.name,
                    role: admin.role
                  }
                });
              } catch (error) {
                res.status(500).json({ error: 'Admin creation failed' });
              }
            };
            return res.status(400).json({ error: 'Email already in use' });
        }

        // Create admin user
        const admin = await User.create({
            email,
            password: await bcrypt.hash(password, 12),
            name,
            role: 'admin',
            isAdmin: true,
            adminPrivileges: privileges || []
        });

        res.status(201).json({
            message: 'Admin created successfully',
            user: {
                id: admin._id,
                email: admin.email,
                name: admin.name,
                role: admin.role
            }
        });
    } catch (error) {
        res.status(500).json({ error: 'Admin creation failed' });
    }
};

exports.verifyEmail = async (req, res, next) => {
    const transaction = await sequelize.transaction();
    const { email, verificationCode } = req.body;
    if (!email || !verificationCode) {
        return res.status(400).json({ status: 'error', message: 'Email and verification code are required.' });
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
            return res.status(400).json({ status: 'error', message: 'Invalid verification code or email.' });
        }
        // Update user to verified
        await user.update({ isVerified: true, verificationCode: null, verificationCodeExpires: null }, { transaction });

        let profile;
        switch (user.role) {
            case 'patient':
                profile = await PatientProfile.create({
                    userId: user.id,
                    firstName: user.firstName,
                    lastName: user.lastName,
                    email: user.email,
                    role: user.role
                }, { transaction });
                break;

            case 'doctor':
                profile = await DoctorProfile.create({
                    firstName: user.firstName,
                    lastName: user.lastName,
                    userId: user.id,
                    email: user.email,
                    role: user.role
                }, { transaction });
                break;

            case 'lab':
                profile = await LabProfile.create({
                    userId: user.id,
                    email: user.email,
                    role: user.role
                }, { transaction });
                break;

            case 'pharmacy':
                profile = await PharmacyProfile.create({
                    userId: user.id,
                    email: user.email,
                    role: user.role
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
            return res.status(400).json({ status: 'error', message: 'User not found or already verified' });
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

        // await sendEmail(email, 'Verify Your Email Address', emailHtml);

        await sendEmail({
            email: email,
            subject: 'Email Verification Code',
            template: 'confirmEmail',
            variables: {
                firstName: user.firstName,
                verificationCode: verificationCode
            }
        });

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
            return res.status(400).json({ status: 'error', message: 'Please provide email and password!' });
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
                },
                {
                    association: 'labProfile',
                    attributes: { exclude: ['createdAt', 'updatedAt'] },
                    required: false
                },
                {
                    association: 'pharmacyProfile',
                    attributes: { exclude: ['createdAt', 'updatedAt'] },
                    required: false
                }
            ]
        });

        if (!user || !(await user.correctPassword(password, user.passwordHash))) {
            return res.status(400).json({ status: 'error', message: 'Incorrect email or password' });
        }

        if (!user.isVerified) {
            return res.status(401).json({ status: 'error', message: "Please verify your email to login" });
        }

        const token = signToken(user);

        user.token = token;
        await user.save();

        const profileMap = {
            patient: user.patientProfile,
            doctor: user.doctorProfile,
            lab: user.labProfile,
            pharmacy: user.pharmacyProfile
        };

        const payload = {
            id: user.id,
            email: user.email,
            role: user.role,
            profile: profileMap[user.role]
        }

        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: 7 * 24 * 60 * 60 * 24 // 7 days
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
};

exports.forgotPassword = async (req, res, next) => {
    try {
        const { email } = req?.body;

        if (!email) {
            return res.status(400).json({
                status: 'error',
                message: 'Please provide your email address'
            });
        }

        // 1. Find user by email
        const user = await User.findOne({ where: { email } });
        if (!user) {
            return res.status(400).json({
                status: 'error',
                message: 'There is no user with this email address, please check the email and try again'
            });
        }

        // 2. Generate random reset token
        const resetToken = crypto.randomBytes(32).toString('hex');
        const passwordResetToken = crypto
            .createHash('sha256')
            .update(resetToken)
            .digest('hex');

        // 3. Set token expiration (10 minutes)
        const passwordResetExpires = Date.now() + 10 * 60 * 1000;

        // 4. Save to database
        await user.update({
            passwordResetToken,
            passwordResetExpires
        });

        // 5. Send email with reset URL
        const resetURL = `${process.env.FRONTEND_URL}/reset-password/${resetToken}`;

        await sendEmail({
            email: user.email,
            subject: 'Your password reset token (valid for 10 minutes)',
            template: 'passwordReset',
            variables: {
                name: user.firstName,
                resetURL
            }
        });

        res.status(200).json({
            status: 'success',
            message: 'A reset link has been sent to your email address'
        });
    } catch (err) {
        next(err);
    }
};

exports.validateResetToken = async (req, res, next) => {
    try {
        const hashedToken = crypto
            .createHash('sha256')
            .update(req.params.token)
            .digest('hex');

        const user = await User.findOne({
            where: {
                passwordResetToken: hashedToken,
                passwordResetExpires: { [Op.gt]: Date.now() }
            }
        });

        if (!user) {
            return res.status(400).json({
                status: 'fail',
                message: 'Token is invalid or has expired'
            });
        }

        res.status(200).json({
            status: 'success',
            message: 'Token is valid'
        });
    } catch (err) {
        next(err);
    }
};

exports.resetPassword = async (req, res, next) => {
    try {
        // 1. Get token from URL and hash it
        const hashedToken = crypto
            .createHash('sha256')
            .update(req.params.token)
            .digest('hex');

        // 2. Find user with this token and check expiration
        const user = await User.findOne({
            where: {
                passwordResetToken: hashedToken,
                passwordResetExpires: { [Op.gt]: Date.now() }
            }
        });

        if (!user) {
            return res.status(400).json({
                status: 'error',
                message: 'Token is invalid or has expired'
            });
        }

        // 3. Update password
        const { password, passwordConfirm } = req.body;

        if (!password || !passwordConfirm) {
            return res.status(400).json({
                status: 'error',
                message: 'Please provide a new password and confirm it'
            });
        }

        if (password !== passwordConfirm) {
            return res.status(400).json({
                status: 'error',
                message: 'Passwords do not match'
            });
        }

        user.passwordHash = await bcrypt.hash(password, 12);
        user.passwordResetToken = null;
        user.passwordResetExpires = null;
        await user.save();

        // 4. Send confirmation email
        await sendEmail({
            email: user.email,
            subject: 'Your password has been changed',
            template: 'passwordChanged',
            variables: {
                name: user.firstName,
                date: new Date().toLocaleString()
            }
        });

        // 5. Create and send JWT
        const token = signToken(user.id);

        res.status(200).json({
            status: 'success',
            token,
            data: {
                user
            }
        });
    } catch (err) {
        next(err);
    }
};

exports.logout = async (req, res, next) => {
    res.clearCookie('token', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/',
    });

    res.json({ message: 'Logged out successfully' })
}