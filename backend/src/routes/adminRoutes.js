const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { protect } = require('../middleware/auth');
const { requireAdmin } = require('../middleware/adminMiddleware');

router.post('/register', protect, requireAdmin(requiredPrivilege = ['manage_users']), adminController.registerAdmin);
router.get('/users', protect, requireAdmin(requiredPrivilege = ['manage_users']), adminController.getAllUsers);
router.get('/users/:id', protect, requireAdmin(requiredPrivilege = ['manage_users']), adminController.getUserById);
router.put('/users/:id', protect, requireAdmin(requiredPrivilege = ['manage_users']), adminController.updateUser);
router.delete('/users/:id', protect, requireAdmin(requiredPrivilege = ['manage_users']), adminController.deleteUser);

module.exports = router;