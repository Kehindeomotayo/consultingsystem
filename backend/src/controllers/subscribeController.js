const Subscription = require('../models/Subscription'); // adjust path as needed
const { v4: uuidv4 } = require('uuid');
const { sendNotification } = require('./notificationController');

// POST /api/subscribe
exports.subscribe = async (req, res) => {
    try {
        const { planId, planName, amount, duration, paymentMethod } = req.body;

        if (!planId || !amount || !paymentMethod) {
            return res.status(400).json({ message: 'Missing subscription details.' });
        }

        const userId = req.user.id;

        const newSubscription = await Subscription.create({
            user: userId,
            planId,
            planName,
            amount,
            duration,
            paymentMethod,
            status: 'pending',
            reference: uuidv4(),
        });

        
        await sendNotification(userId, {
            type: 'subscription',
            title: 'Subscription Created',
            message: `Your subscription for ${planName} has been created. Please proceed to payment.`,
        });
        // Redirect to payment gateway
        const redirectUrl = `/api/payment/${paymentMethod.toLowerCase()}?ref=${newSubscription.reference}`;

        res.status(201).json({
            message: 'Subscription created. Proceed to payment.',
            subscriptionId: newSubscription._id,
            redirectUrl,
        });
    } catch (err) {
        console.error('Subscription Error:', err);
        res.status(500).json({ message: 'Server error. Please try again.' });
    }
};

// GET /api/subscribe/:subscriptionId
exports.getSubscriptionById = async (req, res) => {
    try {
        const subscription = await Subscription.findById(req.params.subscriptionId);

        if (!subscription || subscription.user.toString() !== req.user.id) {
            return res.status(404).json({ message: 'Subscription not found.' });
        }

        res.json(subscription);
    } catch (err) {
        res.status(500).json({ message: 'Error fetching subscription.' });
    }
};

// GET /api/subscribe/
exports.getAllSubscriptions = async (req, res) => {
    try {
        const subscriptions = await Subscription.find({ user: req.user.id }).sort({ createdAt: -1 });
        res.json(subscriptions);
    } catch (err) {
        res.status(500).json({ message: 'Failed to fetch subscriptions.' });
    }
};

// DELETE /api/subscribe/:subscriptionId
exports.cancelSubscription = async (req, res) => {
    try {
        const subscription = await Subscription.findById(req.params.subscriptionId);

        if (!subscription || subscription.user.toString() !== req.user.id) {
            return res.status(404).json({ message: 'Subscription not found.' });
        }

        subscription.status = 'cancelled';
        await subscription.save();

        await sendNotification(req.user.id, {
            type: 'subscription',
            title: 'Subscription Cancelled',
            message: `Your subscription for ${subscription.planName} has been cancelled.`,
        });

        res.json({ message: 'Subscription cancelled successfully.' });
    } catch (err) {
        res.status(500).json({ message: 'Failed to cancel subscription.' });
    }
};
