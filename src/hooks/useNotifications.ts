import { useEffect, useState } from 'react';
import { NotificationItem, subscribeToNotifications, markNotificationAsRead, markAllNotificationsAsRead, deleteNotification} from '@/services';

export const useNotifications = () => {
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Count unread notifications
  const unreadCount = notifications.filter(item => !item.isRead).length;

  useEffect(() => {
    const unsubscribe = subscribeToNotifications(
      data => {
        setNotifications(data);
        setLoading(false);
        setError(null);
      },
      err => {
        setError(err.message);
        setLoading(false);
      },
    );

    // Stop listening when screen is removed
    return () => unsubscribe();
  }, []);

  // Mark one notification as read
  const markAsRead = async (id: string) => {
    try {
      await markNotificationAsRead(id);
    } catch (err) {
      console.log('Mark read error:', err);
    }
  };

  // Mark all as read
  const markAllAsRead = async () => {
    try {
      await markAllNotificationsAsRead();
    } catch (err) {
      console.log('Mark all error:', err);
    }
  };

  // Delete notification
  const removeNotification = async (id: string) => {
    try {
      await deleteNotification(id);
    } catch (err) {
      console.log('Delete error:', err);
    }
  };

  return {
    notifications,
    unreadCount,
    loading,
    error,
    markAsRead,
    markAllAsRead,
    removeNotification,
  };
};
