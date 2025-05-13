const Notification = require('../models/Notification');

const clients = new Map();

exports.getNotifications = async (req, res) => {
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    res.flushHeaders();

    const userId = req.user.id;

    clients.set(userId, res);

    // Send initial heartbeat
    res.write('event: heartbeat\ndata: {}\n\n');

    // Remove client when connection closes
    req.on('close', () => {
        clients.delete(userId);
    });
}

exports.sendNotification = async (userId, data) => {
    try {
        // 1. Save to database first
        const notification = await Notification.create({
            userId,
            type: data.type,
            title: data.title,
            message: data.message,
            relatedEntityId: data.relatedEntityId || null,
            read: false
        });

        // 2. Send via SSE if client is connected
        const client = clients.get(userId);
        if (client) {
            client.write(`data: ${JSON.stringify({
                id: notification.id,
                type: notification.type,
                title: notification.title,
                message: notification.message,
                createdAt: notification.createdAt
            })}\n\n`);
        }

        return notification;
    } catch (error) {
        console.error('Error sending notification:', error);
        throw error;
    };
};

exports.getUnreadNotifications = async (req, res) => {
    const userId = req.user.id;
    try {
        const notifications = await Notification.findAll({
            where: {
                userId,
                read: false
            },
            order: [['createdAt', 'DESC']]
        });
        res.json({
            success: true,
            notifications
        });
    } catch (error) {
        console.error('Error fetching notifications:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching notifications'
        });
    };
};


exports.markAsRead = async (req, res) => {
    try {
        const { notificationIds } = req.body;
        await notificationController.markAsRead(notificationIds, req.user.id);
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: 'Failed to mark notifications as read' });
    }
};