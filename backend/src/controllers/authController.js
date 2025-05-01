const jwt = require('jsonwebtoken');
const User = require('../models/user');
const PatientProfile = require('../models/patientProfile');
const { sequelize } = require('../config/database');
const bcrypt = require('bcryptjs')
const { promisify } = require('util');

const signToken = id => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN
    });
};

exports.signup = async (req, res, next) => {
    const transaction = await sequelize.transaction();
    const { email, password, role } = req.body;
    try {

        const existing = await User.findOne({ where: { email } });
        if (existing) return res.status(400).json({ error: 'Email already in use' });

        const password_hash = await bcrypt.hash(password, 12);

        const newUser = await User.create({
            email,
            password_hash,
            role
        }, { transaction });

        if (role === 'patient') {
            await PatientProfile.create({ userId: newUser.id }, { transaction })
        }

        await transaction.commit();

        const token = signToken(newUser.id);

        res.status(201).json({
            status: 'success',
            token,
            data: {
                user: newUser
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

        const user = await User.findOne({ where: { email } });

        if (!user || !(await user.correctPassword(password, user.password_hash))) {
            return res.status(400).json({ error: 'Incorrect email or password' });
        }

        const token = signToken(user.id);

        res.status(200).json({
            status: 'success',
            token,
            data: {
                user
            }
        });
    } catch (error) {
        console.log(error)
        next(error)
    }
}
