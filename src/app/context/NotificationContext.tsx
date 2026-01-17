import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface Notification {
  id: string;
  type: 'booking_success' | 'schedule_reminder' | 'promo' | 'workout_reminder' | 'venue_event';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  data?: any;
}

interface NotificationContextType {
  notifications: Notification[];
  unreadCount: number;
  addNotification: (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  clearNotification: (id: string) => void;
  clearAllNotifications: () => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export function NotificationProvider({ children }: { children: ReactNode }) {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  // Load notifications from localStorage
  useEffect(() => {
    const stored = localStorage.getItem('fitloc_notifications');
    if (stored) {
      setNotifications(JSON.parse(stored));
    }
  }, []);

  // Save notifications to localStorage
  useEffect(() => {
    localStorage.setItem('fitloc_notifications', JSON.stringify(notifications));
  }, [notifications]);

  // Check for workout reminders (if user hasn't booked in 3 days)
  useEffect(() => {
    const checkWorkoutReminder = () => {
      const lastBooking = localStorage.getItem('fitloc_last_booking_date');
      if (lastBooking) {
        const lastDate = new Date(lastBooking);
        const now = new Date();
        const daysDiff = Math.floor((now.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24));
        
        if (daysDiff >= 3) {
          // Check if reminder already sent today
          const reminderSentToday = notifications.some(
            n => n.type === 'workout_reminder' && 
            new Date(n.timestamp).toDateString() === now.toDateString()
          );
          
          if (!reminderSentToday) {
            addNotification({
              type: 'workout_reminder',
              title: 'Waktunya Olahraga! 💪',
              message: 'Sudah 3 hari kamu tidak booking. Yuk mulai olahraga lagi untuk hidup lebih sehat!',
            });
          }
        }
      }
    };

    checkWorkoutReminder();
    const interval = setInterval(checkWorkoutReminder, 1000 * 60 * 60); // Check every hour
    return () => clearInterval(interval);
  }, [notifications]);

  const addNotification = (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => {
    const newNotification: Notification = {
      ...notification,
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      read: false,
    };
    setNotifications(prev => [newNotification, ...prev]);
  };

  const markAsRead = (id: string) => {
    setNotifications(prev =>
      prev.map(n => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const clearNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const clearAllNotifications = () => {
    setNotifications([]);
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        unreadCount,
        addNotification,
        markAsRead,
        markAllAsRead,
        clearNotification,
        clearAllNotifications,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotifications() {
  const context = useContext(NotificationContext);
  if (context === undefined) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
}
