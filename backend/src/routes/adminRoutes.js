const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { protect, restrictTo } = require('../middleware/auth');
const { requireAdmin } = require('../middleware/adminMiddleware');
const { route } = require('./authRoutes');

router.post('/register', protect, restrictTo('admin'), adminController.registerAdmin);
router.get('/users', protect, restrictTo('admin'), adminController.getAllUsers);
router.get('/users/:id', protect, requireAdmin(requiredPrivilege = ['manage_users']), adminController.getUserById);
router.put('/users/:id', protect, requireAdmin(requiredPrivilege = ['manage_users']), adminController.updateUser);
router.delete('/users/:id', protect, requireAdmin(requiredPrivilege = ['manage_users']), adminController.deleteUser);
router.get('/stats', protect, restrictTo('admin'), adminController.getUserStats);
router.get('/consultations', protect, restrictTo('admin'), adminController.getConsultationStats);
router.get('/users-distribution', protect, restrictTo('admin'), adminController.getUserDistribution);
router.get('/recent-consultations', protect, restrictTo('admin'), adminController.getRecentConsultations);
router.get('/all-consultations', protect, restrictTo('admin'), adminController.getAllConsultations);
router.get('/patients', protect, restrictTo('admin'), adminController.getAllPatients);
router.get('/doctors', protect, restrictTo('admin'), adminController.getAllDoctors);
router.get('/labs', protect, restrictTo('admin'), adminController.getAllLabs);
router.get('/pharmacies', protect, restrictTo('admin'), adminController.getAllPharmacies);
router.put('/doctors/:id/verify', protect, restrictTo('admin'), adminController.verifyDoctor);
router.put('/labs/:id/verify', protect, restrictTo('admin'), adminController.verifyLab);
router.put('/pharmacies/:id/verify', protect, restrictTo('admin'), adminController.verifyPharmacy);

module.exports = router;