const jwt = require('jsonwebtoken');
const User = require('../models/user');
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
        if (existing) return res.status(400).json({ message: 'Email already in use' });

        const password_hash = await bcrypt.hash(password, 12);

        const newUser = await User.create({
            email,
            password_hash,
            role
        }, { transaction });

        // await Profile.create({
        //     ...profileData,
        //     userId: newUser.id
        // }, { transaction });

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

// Rest of the auth controller remains similar but with Sequelize syntax