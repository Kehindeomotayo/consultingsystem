const express = require('express');
const router = express.Router();
const { protect, restrictTo } = require('../middleware/auth');
const notificationController = require('../controllers/notificationController');

router.get('/stream', protect, notificationController.getNotifications);
router.get('/', protect, notificationController.getUnreadNotifications);
router.get('/all', protect, notificationController.getAllNotifications);
router.patch('/mark-read', protect, notificationController.markAsRead);

module.exports = router;