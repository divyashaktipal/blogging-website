const NotificationCard = ({ notification, onDismiss }) => {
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

  return (
    <div className="bg-white rounded-lg p-4 border border-grey flex items-center justify-between hover:shadow-lg transition-shadow">
      <div className="flex items-center gap-3">
        <div className="p-3 bg-grey rounded-full">
          <i className={`fi ${getIcon(notification.type)} text-purple`}></i>
        </div>
        <div>
          <p className="font-medium text-sm">{notification.message}</p>
          <p className="text-xs text-dark-grey">{notification.date}</p>
        </div>
      </div>
      {onDismiss && (
        <button
          onClick={onDismiss}
          className="text-dark-grey hover:text-black"
        >
          <i className="fi fi-rr-cross-small"></i>
        </button>
      )}
    </div>
  );
};

export default NotificationCard;
