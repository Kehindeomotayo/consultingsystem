const User = require('../models/user');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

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

exports.getAllUsers = async (req, res) => {
    // Verify current user is admin
    if (!req.user.isAdmin) {
        return res.status(403).json({ error: 'Unauthorized' });
    }

    try {
        const users = await User.find().select('-password');
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch users' });
    }
};

exports.getUserById = async (req, res) => {
    // Verify current user is admin
    if (!req.user.isAdmin) {
        return res.status(403).json({ error: 'Unauthorized' });
    }

    try {
        const user = await User.findById(req.params.id).select('-password');
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch user' });
    }
};

exports.updateUser = async (req, res) => {
    // Verify current user is admin
    if (!req.user.isAdmin) {
        return res.status(403).json({ error: 'Unauthorized' });
    }

    try {
        const { email, name, privileges } = req.body;

        const user = await User.findByIdAndUpdate(req.params.id, {
            email,
            name,
            adminPrivileges: privileges || []
        }, { new: true }).select('-password');

        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ error: 'Failed to update user' });
    }
};

exports.deleteUser = async (req, res) => {
    // Verify current user is admin
    if (!req.user.isAdmin) {
        return res.status(403).json({ error: 'Unauthorized' });
    }

    try {
        const user = await User.findByIdAndDelete(req.params.id);
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        res.status(200).json({ message: 'User deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete user' });
    }
};