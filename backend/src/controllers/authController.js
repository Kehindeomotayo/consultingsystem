const jwt = require('jsonwebtoken');
const User = require('../models/user');
const PatientProfile = require('../models/patientProfile');
const DoctorProfile = require('../models/doctorProfile');
const LabProfile = require('../models/labProfile');
const PharmacyProfile = require('../models/pharmacyProfile');
const { sequelize } = require('../config/database');
const bcrypt = require('bcryptjs')
const { promisify } = require('util');

const signToken = user => {
    return jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN
    });
};

exports.signup = async (req, res, next) => {
    const transaction = await sequelize.transaction();
    const { email, password, role } = req?.body;

    if (!email || !password || !role) {
        return res.status(400).json({ error: 'Email, password, and role are required.' });
    }

    const validRoles = ['patient', 'doctor', 'lab', 'pharmacy'];
    if (!validRoles.includes(role)) {
        return res.status(400).json({ error: 'Invalid role specified.' });
    }

    try {

        const existing = await User.findOne({ where: { email } });
        if (existing) return res.status(400).json({ error: 'Email already in use' });

        const passwordHash = await bcrypt.hash(password, 12);

        const newUser = await User.create({
            email,
            passwordHash,
            role
        }, { transaction });

        let profile;
        switch (role) {
            case 'patient':
                profile = await PatientProfile.create({
                    userId: newUser.id
                }, { transaction });
                break;

            case 'doctor':
                profile = await DoctorProfile.create({
                    userId: newUser.id
                }, { transaction });
                break;

            case 'lab':
                profile = await LabProfile.create({
                    userId: newUser.id,
                }, { transaction });
                break;

            case 'pharmacy':
                profile = await PharmacyProfile.create({
                    userId: newUser.id
                }, { transaction });
                break;

            default:
                throw new Error('Invalid role specified');
        }

        await transaction.commit();

        const token = signToken(newUser);

        res.status(201).json({
            status: 'success',
            token,
            data: {
                user: newUser,
                profile: profile
            }
        });
    } catch (error) {
        await transaction.rollback();
        console.log(error)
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
