const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { protect, restrictTo } = require('../middleware/auth');
const { requireAdmin } = require('../middleware/adminMiddleware');

router.post('/register', protect, requireAdmin(requiredPrivilege = ['manage_users']), adminController.registerAdmin);
router.get('/users', protect, restrictTo('admin'), adminController.getAllUsers);
router.get('/users/:id', protect, requireAdmin(requiredPrivilege = ['manage_users']), adminController.getUserById);
router.put('/users/:id', protect, requireAdmin(requiredPrivilege = ['manage_users']), adminController.updateUser);
router.delete('/users/:id', protect, requireAdmin(requiredPrivilege = ['manage_users']), adminController.deleteUser);
router.get('/stats', protect, restrictTo('admin'), adminController.getUserStats);
router.get('/consultations', protect, restrictTo('admin'), adminController.getConsultationStats);
router.get('/users-distribution', protect, restrictTo('admin'), adminController.getUserDistribution);
router.get('/recent-consultations', protect, restrictTo('admin'), adminController.getRecentConsultations);
router.get('/doctors', protect, restrictTo('admin'), adminController.getAllDoctors);
router.get('/labs', protect, restrictTo('admin'), adminController.getAllLabs);

module.exports = router;