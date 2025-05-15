// hooks/useNotifications.js
import { useState, useEffect } from 'react';

export function useNotifications(userId) {
    const [notifications, setNotifications] = useState([]);

    useEffect(() => {
        if (!userId) return;

        // Fetch existing unread notifications
        const fetchNotifications = async () => {
            const response = await fetch('/api/notifications');
            const data = await response.json();
            setNotifications(prev => [...prev, data.notifications]);
            console.log('Fetched notifications:', data.notifications);
            console.log('All notifications:', notifications);
        };

        fetchNotifications();

        // Set up SSE connection
        const eventSource = new EventSource(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/notifications/stream`, {
            withCredentials: true
        });

        eventSource.onmessage = (e) => {
            console.log(e);
            const newNotification = JSON.parse(e.data);
            console.log('New notification:', newNotification);
            console.log(notifications);
            setNotifications(prev => [...prev, newNotification]);
        };

        eventSource.onerror = () => {
            eventSource.close();
            // Reconnect after delay
            setTimeout(() => useNotifications(userId), 5000);
        };

        return () => {
            eventSource.close();
        };
    }, [userId]);

    const markAsRead = async (notificationIds) => {
        await fetch('/api/notifications/mark-read', {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ notificationIds }),
        });
        setNotifications(prev =>
            prev.map(n =>
                notificationIds.includes(n.id) ? { ...n, read: true } : n
            )
        );
    };

    return { notifications, markAsRead };
}