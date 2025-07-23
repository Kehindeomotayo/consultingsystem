const { Sequelize } = require('sequelize');
const User = require('../models/user');
const DoctorProfile = require('../models/doctorProfile');
const LabProfile = require('../models/labProfile');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Consultation = require('../models/consultation');
const { Op } = require('sequelize');
const { sequelize } = require('../config/database');
const PatientProfile = require('../models/patientProfile');
const PharmacyProfile = require('../models/pharmacyProfile');

exports.registerAdmin = async (req, res) => {
    // Verify current user is admin
    if (!req.user.isAdmin) {
        return res.status(403).json({ error: 'Unauthorized' });
    }

    try {
        const { email, password, firstName, lastName, privileges } = req.body;

        // Check if admin exists
        const existingUser = await User.findOne({
            where: { email }
        });
        if (existingUser) {
            return res.status(400).json({ error: 'Email already in use' });
        }

        // Create admin user
        const admin = await User.create({
            email,
            passwordHash: await bcrypt.hash(password, 12),
            firstName,
            lastName,
            role: 'admin',
            isAdmin: true,
            adminPrivileges: privileges || [],
            isVerified: true
        });

        res.status(201).json({
            message: 'Admin created successfully',
            user: {
                id: admin.id,
                email: admin.email,
                name: admin.name,
                role: admin.role
            }
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getAllUsers = async (req, res) => {
    // Verify current user is admin
    if (!req.user.isAdmin) {
        return res.status(403).json({ error: 'Unauthorized' });
    }

    try {
        const users = await User.findAll();

        const formattedUsers = users.map(user => ({
            id: user.id,
            email: user.email,
            firstName: user.firstName,
            lastName: user.lastName,
            role: user.role,
            isVerified: user.isVerified,
            createdAt: new Date(user.createdAt).toLocaleDateString('en-US', {
                year: 'numeric',
                month: '2-digit',
                day: '2-digit'
            }),
            avatar: user.avatar || '/uploads/avatars/default-avatar.jpg',
            status: user.status || 'Active'
        }));
        res.status(200).json(formattedUsers);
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
        const user = await User.findByPk(req.params.id, {
            attributes: { exclude: ['password'] }
        });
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

        // First check if user exists
        const existingUser = await User.findByPk(req.params.id);
        if (!existingUser) {
            return res.status(404).json({ error: 'User not found' });
        }

        // Update the user
        await existingUser.update({
            email,
            name,
            adminPrivileges: privileges || []
        });

        // Return updated user without password
        const updatedUser = await User.findByPk(req.params.id, {
            attributes: { exclude: ['password'] }
        });

        res.status(200).json(updatedUser);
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
        const user = await User.findByPk(req.params.id);
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        await user.destroy();
        res.status(200).json({ message: 'User deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete user' });
    }
};

exports.getUserStats = async (req, res) => {
    // Verify current user is admin
    if (!req.user.isAdmin) {
        return res.status(403).json({ error: 'Unauthorized' });
    }

    try {
        // Get the first day of current month
        const firstDayOfMonth = new Date();
        firstDayOfMonth.setDate(1);
        firstDayOfMonth.setHours(0, 0, 0, 0);

        // Get the first day of previous month
        const firstDayOfLastMonth = new Date();
        firstDayOfLastMonth.setMonth(firstDayOfLastMonth.getMonth() - 1);
        firstDayOfLastMonth.setDate(1);
        firstDayOfLastMonth.setHours(0, 0, 0, 0);

        // Execute all queries in parallel
        const [
            totalPatients,
            totalDoctors,
            totalConsultations,
            newUsers,
            lastMonthPatients,
            lastMonthDoctors,
            lastMonthConsultations,
            lastMonthNewUsers
        ] = await Promise.all([
            // Current counts
            User.count({ where: { role: 'patient' } }),
            User.count({ where: { role: 'doctor' } }),
            Consultation.count(),
            User.count({
                where: {
                    createdAt: {
                        [Op.gte]: firstDayOfMonth
                    }
                }
            }),

            // Previous month counts
            User.count({
                where: {
                    role: 'patient',
                    createdAt: {
                        [Op.gte]: firstDayOfLastMonth,
                        [Op.lt]: firstDayOfMonth
                    }
                }
            }),
            User.count({
                where: {
                    role: 'doctor',
                    createdAt: {
                        [Op.gte]: firstDayOfLastMonth,
                        [Op.lt]: firstDayOfMonth
                    }
                }
            }),
            Consultation.count({
                where: {
                    createdAt: {
                        [Op.gte]: firstDayOfLastMonth,
                        [Op.lt]: firstDayOfMonth
                    }
                }
            }),
            User.count({
                where: {
                    createdAt: {
                        [Op.gte]: firstDayOfLastMonth,
                        [Op.lt]: firstDayOfMonth
                    }
                }
            })
        ]);

        // Calculate percentage trends
        const calculateTrend = (current, previous) => {
            if (previous === 0) return current > 0 ? 100 : 0;
            return Math.round(((current - previous) / previous) * 100);
        };

        return res.status(200).json({
            totalPatients,
            totalDoctors,
            totalConsultations,
            newUsers,
            patientsTrend: calculateTrend(totalPatients, lastMonthPatients),
            doctorsTrend: calculateTrend(totalDoctors, lastMonthDoctors),
            consultationsTrend: calculateTrend(totalConsultations, lastMonthConsultations),
            newUsersTrend: calculateTrend(newUsers, lastMonthNewUsers)
        });

    } catch (error) {
        console.error('Dashboard stats error:', error);
        return res.status(500).json(
            { error: 'Failed to fetch dashboard stats' },
        );
    }
};

exports.getConsultationStats = async (req, res) => {
    // Verify current user is admin
    if (!req.user.isAdmin) {
        return res.status(403).json({ error: 'Unauthorized' });
    }

    try {
        // Define day name mapping and ordering for consistent results
        const dayNameExpr = sequelize.literal(`
            CASE 
                WHEN EXTRACT(DOW FROM "createdAt") = 1 THEN 'Mon' 
                WHEN EXTRACT(DOW FROM "createdAt") = 2 THEN 'Tue' 
                WHEN EXTRACT(DOW FROM "createdAt") = 3 THEN 'Wed' 
                WHEN EXTRACT(DOW FROM "createdAt") = 4 THEN 'Thu' 
                WHEN EXTRACT(DOW FROM "createdAt") = 5 THEN 'Fri' 
                WHEN EXTRACT(DOW FROM "createdAt") = 6 THEN 'Sat' 
                WHEN EXTRACT(DOW FROM "createdAt") = 0 THEN 'Sun' 
            END
        `);

        const dayNumberExpr = sequelize.literal(`
            CASE 
                WHEN EXTRACT(DOW FROM "createdAt") = 0 THEN 7 
                ELSE EXTRACT(DOW FROM "createdAt") 
            END
        `);

        // Current week filter
        const currentWeekFilter = sequelize.literal(
            'date_trunc(\'week\', "createdAt") = date_trunc(\'week\', CURRENT_DATE)'
        );

        // Get consultations grouped by day of week for the current week
        const consultationsData = await Consultation.findAll({
            attributes: [
                [dayNameExpr, 'day'],
                [sequelize.fn('count', '*'), 'consultations'],
                [dayNumberExpr, 'day_number']
            ],
            where: currentWeekFilter,
            group: ['day', 'day_number'],
            order: [[sequelize.literal('day_number'), 'ASC']],
            raw: true
        });

        // Create a complete week structure with all days
        const daysOfWeek = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

        // Process the data - it should already be in the correct order
        const orderedData = {};
        consultationsData.forEach(item => {
            if (item.day) {  // Make sure day is not null
                orderedData[item.day] = parseInt(item.consultations);
            }
        });

        const completeData = daysOfWeek.map(day => {
            return {
                name: day,
                consultations: orderedData[day] || 0
            };
        });

        return res.status(200).json(completeData);
    } catch (error) {
        console.error('Error fetching consultation data:', error);
        return res.status(500).json({
            error: 'Failed to fetch consultation data',
            message: error.message
        });
    }
}

exports.getUserDistribution = async (req, res) => {
    if (!req.user.isAdmin) {
        return res.status(403).json({ error: 'Unauthorized' });
    }

    try {
        const distribution = await User.findAll({
            attributes: [
                'role',
                [sequelize.fn('count', sequelize.col('*')), 'count']
            ],
            group: ['role'],
            raw: true
        });

        // Map to consistent role names
        const roleMap = {
            doctor: 'Doctors',
            patient: 'Patients',
            lab: 'Labs',
            pharmacy: 'Pharmacies',
            admin: 'Admins'
        };

        const colorMap = {
            'Doctors': '#0EA5E9',
            'Patients': '#4ADE80',
            'Labs': '#A78BFA',
            'Pharmacies': '#FB923C',
            'Admins': '#F43F5E'
        };

        const result = distribution
            .filter(item => roleMap[item.role]) // Filter only roles we want to display
            .map(item => ({
                name: roleMap[item.role],
                value: parseInt(item.count),
                color: colorMap[roleMap[item.role]]
            }));

        return res.status(200).json(result);
    } catch (error) {
        console.error('Error fetching user distribution:', error);
        return res.status(500).json({
            error: 'Failed to fetch user distribution',
            message: error.message
        });
    }
};

exports.getRecentConsultations = async (req, res) => {
    if (!req.user.isAdmin) {
        return res.status(403).json({ error: 'Unauthorized' });
    }

    try {
        const consultations = await Consultation.findAll({
            include: [
                {
                    model: User,
                    as: 'patient',
                    attributes: ['id', 'firstName', 'lastName']
                },
                {
                    model: User,
                    as: 'doctor',
                    attributes: ['id', 'firstName', 'lastName']
                }
            ],
            order: [['createdAt', 'DESC']],
            limit: 3,
            raw: true,
            nest: true
        });

        const formattedData = consultations.map(consultation => {
            const status = consultation.status.toLowerCase().replace(' ', '-');
            const date = new Date(consultation.createdAt).toLocaleString('en-US', {
                weekday: 'short',
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            });

            return {
                id: consultation.id,
                patientName: consultation.patient.firstName + ' ' + consultation.patient.lastName,
                doctorName: `Dr. ${consultation.doctor.firstName} ${consultation.doctor.lastName}`,
                date: date,
                status: status,
                imageUrl: consultation.patient.imageUrl || '/placeholder.svg'
            };
        });

        return res.status(200).json(formattedData);
    } catch (error) {
        console.error('Error fetching recent consultations:', error);
        return res.status(500).json({
            error: 'Failed to fetch consultations',
            message: error.message
        });
    }
};

exports.getAllConsultations = async (req, res) => {
    if (!req.user.isAdmin) {
        return res.status(403).json({ error: 'Unauthorized' });
    }
    try {
        const { search, status } = req.query;
        const whereClause = {};
        if (search) {
            whereClause[Sequelize.Op.or] = [
                { '$patient.first_name$': { [Sequelize.Op.iLike]: `%${search}%` } },
                { '$doctor.first_name$': { [Sequelize.Op.iLike]: `%${search}%` } },
                { '$patient.last_name$': { [Sequelize.Op.iLike]: `%${search}%` } },
                { '$doctor.last_name$': { [Sequelize.Op.iLike]: `%${search}%` } }
            ];
        } else {
            whereClause[Sequelize.Op.or] = [
                { '$patient.first_name$': { [Sequelize.Op.ne]: null } },
                { '$doctor.first_name$': { [Sequelize.Op.ne]: null } }
            ];
        }
        if (status) {
            whereClause.status = status;
        } else {
            whereClause.status = {
                [Sequelize.Op.in]: ['active', 'archived', 'pending', 'completed']
            };
        }
        const consultations = await Consultation.findAll({
            where: whereClause,
            include: [
                {
                    model: User,
                    as: 'patient',
                    attributes: ['id', 'firstName', 'lastName']
                },
                {
                    model: User,
                    as: 'doctor',
                    attributes: ['id', 'firstName', 'lastName']
                }
            ],
            order: [['createdAt', 'DESC']],
            raw: true,
            nest: true
        });
        const formattedConsultations = consultations.map(consultation => {
            const status = consultation.status.toLowerCase().replace(' ', '-');
            const date = new Date(consultation.createdAt).toLocaleString('en-US', {
                weekday: 'short',
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            });
            return {
                id: consultation.id,
                patientName: consultation.patient.firstName + ' ' + consultation.patient.lastName,
                doctorName: `Dr. ${consultation.doctor.firstName} ${consultation.doctor.lastName}`,
                type: consultation.type,
                date: date,
                status: status,
                imageUrl: consultation.patient.imageUrl || '/placeholder.svg',
                callOutStatus: consultation.calloutStatus || 'none',
                callOutMessage: consultation.calloutMessage || '',
                notes: consultation.notes || '',
                scheduledAt: consultation.scheduledAt ? new Date(consultation.scheduledAt).toLocaleString('en-US', {
                    weekday: 'short',
                    month: 'short', 
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                }) : 'N/A',
            };
        });
        return res.status(200).json(formattedConsultations);
    } catch (error) {
        console.error('Error fetching consultations:', error);
        return res.status(500).json({
            error: 'Failed to fetch consultations',
            message: error.message
        });
    }
};

exports.verifyDoctor = async (req, res) => {
    if (!req.user.isAdmin) {
        return res.status(403).json({ error: 'Unauthorized' });
    }
    const { id } = req.params;
    try {
        const doctor = await DoctorProfile.findOne({ where: { id: id } });
        if (!doctor) {
            return res.status(404).json({ error: 'Doctor not found' });
        }
        doctor.isVerified = true;
        await doctor.save();
        res.status(200).json({ message: 'Doctor verified successfully' });
    } catch (error) {
        console.error('Error verifying doctor:', error);
        res.status(500).json({ error: 'Failed to verify doctor', message: error.message });
    }
};

exports.verifyLab = async (req, res) => {
    if (!req.user.isAdmin) {
        return res.status(403).json({ error: 'Unauthorized' });
    }
    const { id } = req.params;
    try {
        const lab = await LabProfile.findOne({ where: { id: id } });
        if (!lab) {
            return res.status(404).json({ error: 'Lab not found' });
        }
        lab.isVerified = true;
        await lab.save();
        res.status(200).json({ message: 'Lab verified successfully' });
    } catch (error) {
        console.error('Error verifying lab:', error);
        res.status(500).json({ error: 'Failed to verify lab', message: error.message });
    }
};

exports.verifyPharmacy = async (req, res) => {
    if (!req.user.isAdmin) {
        return res.status(403).json({ error: 'Unauthorized' });
    }
    const { id } = req.params;
    try {
        const pharmacy = await PharmacyProfile.findOne({ where: { id: id } });

        if (!pharmacy) {
            return res.status(404).json({ error: 'Pharmacy not found' });
        }
        pharmacy.isVerified = true;
        await pharmacy.save();
        res.status(200).json({ message: 'Pharmacy verified successfully' });
    } catch (error) {
        console.error('Error verifying pharmacy:', error);
        res.status(500).json({ error: 'Failed to verify pharmacy', message: error.message });
    }
};

exports.getAllDoctors = async (req, res) => {
    if (!req.user.isAdmin) {
        return res.status(403).json({ error: 'Unauthorized' });
    }

    try {
        const { search } = req.query;

        const whereClause = {
            role: 'doctor'
        };

        if (search) {
            whereClause[Sequelize.Op.or] = [
                { name: { [Sequelize.Op.iLike]: `%${search}%` } },
                { speciality: { [Sequelize.Op.iLike]: `%${search}%` } }
            ];
        }

        const doctors = await DoctorProfile.findAll({
            include: {
                model: User,
                attributes: ['id', 'email', 'role'],
                where: { role: 'doctor' }
            }
        });

        const formattedDoctors = doctors.map(doctor => ({
            id: doctor.id,
            name: `Dr. ${doctor.firstName} ${doctor.lastName}`,
            role: doctor.role || 'doctor',
            speciality: doctor.specialization || 'General',
            patients: doctor.patientCount || 0,
            status: doctor.status || 'Active',
            avatar: doctor.avatar || '/placeholder.svg',
            cvUrl: doctor.cvUrl || null,
            degreeCertificateUrl: doctor.degreeCertificateUrl || null,
            backgroundCheckUrl: doctor.backgroundCheckUrl || null,
            workReference: doctor.workReference || null,
            isVerified: doctor.isVerified,
            email: doctor.email,
            phone: doctor.phone || 'N/A',
            address: doctor.address || 'N/A',
            yearsOfExperience: doctor.yearsOfExperience || 0,
            licenceNumber: doctor.licenceNumber || 'N/A',
            firstName: doctor.firstName,
            lastName: doctor.lastName,
            createdAt: doctor.createdAt ? new Date(doctor.createdAt).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric'
            }) : 'N/A'
        }));

        return res.status(200).json(formattedDoctors);
    } catch (error) {
        console.error('Error fetching doctors:', error);
        return res.status(500).json({
            error: 'Failed to fetch doctors',
            message: error.message
        });
    }
};

exports.getAllPatients = async (req, res) => {
    if (!req.user.isAdmin) {
        return res.status(403).json({ error: 'Unauthorized' });
    }
    try {
        const { search } = req.query;

        const whereClause = {
            role: 'patient'
        };

        if (search) {
            whereClause[Sequelize.Op.or] = [
                { firstName: { [Sequelize.Op.iLike]: `%${search}%` } },
                { lastName: { [Sequelize.Op.iLike]: `%${search}%` } }
            ];
        }

        const patients = await PatientProfile.findAll({
            where: whereClause,
            attributes: ['id', 'firstName', 'lastName', 'email', 'avatar', 'dateOfBirth', 'phone', 'address', 'country', 'role', 'createdAt'],
            order: [['firstName', 'ASC']],
            raw: true
        });

        const formattedPatients = patients.map(patient => {
            const age = patient.dateOfBirth
                ? Math.floor((new Date() - new Date(patient.dateOfBirth)) / (1000 * 60 * 60 * 24 * 365.25))
                : null;
            return {
                id: patient.id,
                name: `${patient.firstName} ${patient.lastName}`,
                role: patient.role || 'patient',
                email: patient.email,
                age: age ? Math.floor(age) : 'N/A',
                lastVisit: 'N/A', // Placeholder, as we don't have last visit data in this context
                status: 'Active', // Placeholder, as we don't have status data in this
                imageUrl: patient.imageUrl || '/placeholder.svg',
                createdAt: patient.createdAt ? new Date(patient.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric'
                }) : 'N/A',
                phone: patient.phone || 'N/A',
                address: patient.address || 'N/A',
                country: patient.country || 'N/A',
                isVerified: true,
                avatar: patient.avatar || '/placeholder-avatar.svg',
                dateOfBirth: patient.dateOfBirth ? new Date(patient.dateOfBirth).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric'
                }) : 'N/A',
            }
        });

        return res.status(200).json(formattedPatients);
    } catch (error) {
        console.error('Error fetching patients:', error);
        return res.status(500).json({
            error: 'Failed to fetch patients',
            message: error.message
        });
    }
};

exports.getAllLabs = async (req, res) => {
    if (!req.user.isAdmin) {
        return res.status(403).json({ error: 'Unauthorized' });
    }

    try {
        const { search } = req.query;

        const whereClause = {
            role: 'lab'
        };

        if (search) {
            whereClause[Sequelize.Op.or] = [
                { name: { [Sequelize.Op.iLike]: `%${search}%` } },
                { labType: { [Sequelize.Op.iLike]: `%${search}%` } },
                { location: { [Sequelize.Op.iLike]: `%${search}%` } }
            ];
        }

        const labs = await LabProfile.findAll({
            where: whereClause,
            attributes: [
                'id',
                'labName',
                // [sequelize.literal('lab_type'), 'type'],
                // [sequelize.literal('test_count'), 'tests'],
                'address',
                'status',
                'avatar',
                'isVerified',
                'type',
                'verificationDocuments',
                'licenceNumber',
                'role',
                'createdAt',
                'email',
                'phone'
            ],
            // include: [{
            //     model: LabTest,
            //     as: 'tests',
            //     attributes: [],
            //     required: false
            // }],
            // group: ['User.id'],
            order: [['labName', 'ASC']],
            raw: true
        });

        const formattedLabs = labs.map(lab => ({
            id: lab.id,
            name: lab.labName || 'Unknown Lab',
            type: lab.type || 'Diagnostic Center',
            tests: lab.tests || 0,
            location: lab.address || 'Unknown',
            status: lab.status || 'Active',
            imageUrl: lab.avatar || '/placeholder-lab.svg',
            verificationDocuments: lab.verificationDocuments || null,
            licenceNumber: lab.licenceNumber || 'N/A',
            isVerified: lab.isVerified,
            role: lab.role || 'lab',
            email: lab.email || 'N/A',
            phone: lab.phone || 'N/A',
            createdAt: lab.createdAt ? new Date(lab.createdAt).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric'
            }) : 'N/A',
            address: lab.address || 'Unknown Address',
        }));

        return res.status(200).json(formattedLabs);
    } catch (error) {
        console.error('Error fetching labs:', error);
        return res.status(500).json({
            error: 'Failed to fetch labs',
            message: error.message
        });
    }
};

exports.getAllPharmacies = async (req, res) => {
    if (!req.user.isAdmin) {
        return res.status(403).json({ error: 'Unauthorized' });
    }
    try {
        const pharmacies = await PharmacyProfile.findAll({
            attributes: ['id', 'userId', 'address', 'avatar', 'pharmacyName', 'contact', 'isVerified', 'verificationDocuments', 'role', 'createdAt', 'email', 'phone'], // Adjust attributes as needed
            order: [['createdAt', 'DESC']] // Optional: order by creation date
        });

        const formattedPharmacies = pharmacies.map(pharmacy => ({
            id: pharmacy.id,
            name: pharmacy.pharmacyName || 'Unknown Pharmacy',
            email: pharmacy.email || 'N/A',
            contact: pharmacy.contact || 'N/A',
            address: pharmacy.address || 'Unknown Address',
            status: pharmacy.status || 'Active',
            imageUrl: pharmacy.avatar || '/placeholder-pharmacy.svg',
            isVerified: pharmacy.isVerified,
            verificationDocuments: pharmacy.verificationDocuments || null,
            role: pharmacy.role || 'pharmacy',
            licenceNumber: pharmacy.licenceNumber || 'N/A',
            phone: pharmacy.phone || 'N/A',
            country: pharmacy.country || 'N/A',
            createdAt: pharmacy.createdAt ? new Date(pharmacy.createdAt).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric'
            }) : 'N/A'
        }));

        return res.status(200).json(formattedPharmacies);
    } catch (error) {
        console.error('Error fetching pharmacies:', error);
        return res.status(500).json({
            error: 'Failed to fetch pharmacies',
            message: error.message
        });
    }
};
