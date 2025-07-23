const Notification = require('../models/notification');

const clients = new Map(); // { userId: Set of responses }

// SSE Connection
exports.getNotifications = async (req, res) => {
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    res.flushHeaders();

    const userId = req.user.id;

    // Allow multiple connections per user (tabs/devices)
    if (!clients.has(userId)) {
        clients.set(userId, new Set());
    }
    clients.get(userId).add(res);

    // Initial heartbeat and retry timeout
    res.write('retry: 10000\n'); // Retry after 10s if disconnected
    res.write('event: heartbeat\ndata: {}\n\n');

    // Heartbeat interval
    const heartbeat = setInterval(() => {
        res.write('event: heartbeat\ndata: {}\n\n');
    }, 30000); // every 30 seconds

    // Handle client disconnect
    req.on('close', () => {
        clearInterval(heartbeat);
        const userClients = clients.get(userId);
        if (userClients) {
            userClients.delete(res);
            if (userClients.size === 0) {
                clients.delete(userId);
            }
        }
    });
};

// Send Notification
exports.sendNotification = async (userId, data) => {
    try {
        const notification = await Notification.create({
            userId,
            type: data.type,
            title: data.title,
            message: data.message,
            read: false
        });

        const userClients = clients.get(userId);
        if (userClients) {
            const payload = `data: ${JSON.stringify({
                id: notification.id,
                type: notification.type,
                title: notification.title,
                message: notification.message,
                createdAt: notification.createdAt
            })}\n\n`;

            userClients.forEach((client) => {
                try {
                    client.write(payload);
                } catch (err) {
                    console.error('Failed to write to client:', err);
                }
            });
        }

        return notification;
    } catch (error) {
        console.error('Error sending notification:', error);
        throw error;
    }
};

// Get Unread Notifications
exports.getUnreadNotifications = async (req, res) => {
    const userId = req.user.id;
    try {
        const notifications = await Notification.findAll({
            where: { userId, read: false },
            order: [['createdAt', 'DESC']]
        });
        res.json({ success: true, notifications });
    } catch (error) {
        console.error('Error fetching notifications:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching notifications'
        });
    }
};

exports.getAllNotifications = async (req, res) => {
    const userId = req.user.id;
    try {
        const notifications = await Notification.findAll({
            where: { userId },
            order: [['createdAt', 'DESC']]
        });
        res.json({ success: true, notifications });
    } catch (error) {
        console.error('Error fetching all notifications:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching all notifications'
        });
    }
};

// Mark as Read
exports.markAsRead = async (req, res) => {
    const { notificationIds } = req.body;
    const userId = req.user.id;

    try {
        await Notification.update(
            { read: true },
            {
                where: {
                    id: notificationIds,
                    userId
                }
            }
        );

        res.json({ success: true });
    } catch (error) {
        console.error('Error marking as read:', error);
        res.status(500).json({ error: 'Failed to mark notifications as read' });
    }
};
