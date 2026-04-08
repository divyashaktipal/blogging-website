import { useState } from 'react';
import NoData from '../components/nodata.component';

const NotificationsPage = () => {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'comment',
      message: 'John Doe commented on your blog post',
      blog: 'React Hooks Guide',
      date: '2024-03-25T10:30:00',
      read: false
    },
    {
      id: 2,
      type: 'like',
      message: 'Jane Smith liked your blog post',
      blog: 'Node.js Best Practices',
      date: '2024-03-24T15:45:00',
      read: false
    },
    {
      id: 3,
      type: 'follow',
      message: 'Alex Johnson started following you',
      date: '2024-03-23T08:20:00',
      read: true
    }
  ]);

  const markAsRead = (id) => {
    setNotifications(notifications.map(notif =>
      notif.id === id ? { ...notif, read: true } : notif
    ));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(notif => ({ ...notif, read: true })));
  };

  const deleteNotification = (id) => {
    setNotifications(notifications.filter(notif => notif.id !== id));
  };

  const getIcon = (type) => {
    switch (type) {
      case 'comment':
        return 'fi-rr-comment';
      case 'like':
        return 'fi-rr-heart';
      case 'follow':
        return 'fi-rr-user-add';
      default:
        return 'fi-rr-bell';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now - date;
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (hours < 1) return 'Just now';
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    return date.toLocaleDateString();
  };

  return (
    <section className="h-cover bg-grey">
      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="font-gelasio text-4xl font-bold">Notifications</h1>
          {notifications.some(n => !n.read) && (
            <button
              onClick={markAllAsRead}
              className="text-black font-medium hover:underline"
            >
              Mark all as read
            </button>
          )}
        </div>

        {notifications.length > 0 ? (
          <div className="space-y-3">
            {notifications.map((notif) => (
              <div
                key={notif.id}
                onClick={() => markAsRead(notif.id)}
                className={`rounded-lg p-4 transition-colors cursor-pointer flex items-start justify-between ${
                  notif.read
                    ? 'bg-white hover:bg-grey'
                    : 'bg-purple/5 border border-purple/20 hover:bg-purple/10'
                }`}
              >
                <div className="flex items-start gap-4 flex-1">
                  <div className={`p-3 rounded-full ${
                    notif.read ? 'bg-grey' : 'bg-purple/20'
                  }`}>
                    <i className={`fi ${getIcon(notif.type)} ${
                      notif.read ? 'text-dark-grey' : 'text-purple'
                    }`}></i>
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">{notif.message}</p>
                    {notif.blog && (
                      <p className="text-sm text-dark-grey mt-1">
                        on "{notif.blog}"
                      </p>
                    )}
                    <p className="text-xs text-dark-grey mt-2">
                      {formatDate(notif.date)}
                    </p>
                  </div>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteNotification(notif.id);
                  }}
                  className="text-dark-grey hover:text-black ml-4"
                >
                  <i className="fi fi-rr-cross-small"></i>
                </button>
              </div>
            ))}
          </div>
        ) : (
          <NoData message="No notifications. Stay tuned!" />
        )}
      </div>
    </section>
  );
};

export default NotificationsPage;
