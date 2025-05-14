const jwt = require('jsonwebtoken');
const User = require('../models/user');

const protect = async (req, res, next) => {

    const token = req.cookies?.token;

    if (!token) {
        console.log('No token found in cookies');
        return res.status(401).json({
            error: 'Not authorized, no token found in cookies'
        });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findByPk(decoded.id);

        if (!user) {
            return res.status(401).json({ error: 'User no longer exists' });
        }

        if (!user.isVerified) {
            return res.status(401).json({ error: 'Please verify your email to continue'})
        }

        req.user = user;
        next();
    } catch (err) {
        console.error(err);
        res.status(401).json({ error: 'Invalid or expired token' });
    }
};

const restrictTo = (...roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            throw new Error('You do not have permission to perform this action');
        }
        next();
    }
}

module.exports = { protect, restrictTo };
