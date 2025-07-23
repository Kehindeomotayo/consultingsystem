const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const subscribeController = require('../controllers/subscribeController');

// Subscribe to a service
router.post('/', protect, subscribeController.subscribe);

// Get subscription details by ID
router.get('/:subscriptionId', protect, subscribeController.getSubscriptionById);

// Get all subscriptions for the authenticated user
router.get('/', protect, subscribeController.getAllSubscriptions);

// Cancel a subscription
router.delete('/:subscriptionId', protect, subscribeController.cancelSubscription);

module.exports = router;
