import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { 
  BellIcon, 
  CheckCircleIcon, 
  ExclamationTriangleIcon, 
  InformationCircleIcon 
} from '@heroicons/react/24/solid';
import { toast } from 'react-toastify';
import api from '../services/api';

const NotificationBadge = ({ type }) => {
  const badgeColors = {
    success: 'bg-green-500',
    warning: 'bg-yellow-500',
    error: 'bg-red-500',
    info: 'bg-blue-500'
  };

  const icons = {
    success: CheckCircleIcon,
    warning: ExclamationTriangleIcon,
    error: ExclamationTriangleIcon,
    info: InformationCircleIcon
  };

  const Icon = icons[type] || InformationCircleIcon;
  const bgColor = badgeColors[type] || 'bg-gray-500';

  return (
    <div className={`p-2 rounded-full ${bgColor} text-white inline-flex items-center justify-center`}>
      <Icon className="w-5 h-5" />
    </div>
  );
};

const NotificationsPage = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('all');
  const user = useSelector((state) => state.auth.user?.user);

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        setLoading(true);
        setError(null);
        
        if (!user) {
          throw new Error('User not authenticated');
        }

        console.log('Fetching notifications:', {
          userId: user._id,
          username: user.username,
          apiBaseUrl: process.env.REACT_APP_API_BASE_URL
        });

        const response = await api.get('/notifications');
        
        console.log('Full notification response:', {
          status: response.status,
          data: response.data,
          headers: response.headers
        });
        
        if (!response.data || !Array.isArray(response.data)) {
          throw new Error('Invalid response format');
        }

        setNotifications(response.data);
        setLoading(false);
      } catch (error) {
        console.error('Failed to fetch notifications:', error);
        
        // More detailed error handling
        const errorMessage = error.response?.data?.message || 
                             error.message || 
                             'Unknown error occurred';
        
        console.error('Detailed Error:', {
          status: error.response?.status,
          data: error.response?.data,
          message: errorMessage,
          config: error.config
        });
        
        toast.error(`Failed to load notifications: ${errorMessage}`, {
          position: "top-right",
          autoClose: 3000,
        });
        
        setError(errorMessage);
        setLoading(false);
      }
    };

    fetchNotifications();
  }, [user]);

  const handleMarkAsRead = async (notificationId) => {
    try {
      await api.put(`/notifications/${notificationId}/read`);
      setNotifications(prev => 
        prev.map(notification => 
          notification._id === notificationId 
            ? { ...notification, isRead: true } 
            : notification
        )
      );
      toast.success('Notification marked as read', {
        position: "top-right",
        autoClose: 2000,
      });
    } catch (error) {
      console.error('Failed to mark notification as read:', error);
      toast.error('Could not mark notification as read', {
        position: "top-right",
        autoClose: 3000,
      });
    }
  };

  const filteredNotifications = notifications.filter(notification => 
    filter === 'all' || notification.type === filter
  );

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8 text-center text-red-500">
        <BellIcon className="w-16 h-16 mx-auto mb-4 text-red-500" />
        <h2 className="text-2xl font-bold mb-4">Failed to Load Notifications</h2>
        <p>{error}</p>
        <button 
          onClick={() => window.location.reload()}
          className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center mb-6">
        <BellIcon className="w-10 h-10 mr-4 text-gray-600" />
        <h1 className="text-3xl font-bold text-gray-800">Notifications</h1>
      </div>

      <div className="mb-4 flex space-x-2">
        {['all', 'success', 'warning', 'error', 'info'].map(type => (
          <button
            key={type}
            onClick={() => setFilter(type)}
            className={`px-4 py-2 rounded-lg ${
              filter === type 
                ? 'bg-blue-500 text-white' 
                : 'bg-gray-200 text-gray-700'
            } capitalize`}
          >
            {type}
          </button>
        ))}
      </div>

      {loading && (
        <div className="text-center text-gray-500 py-8">
          Loading notifications...
        </div>
      )}

      {!loading && filteredNotifications.length === 0 && (
        <div className="text-center text-gray-500 py-8">
          No notifications found
        </div>
      )}

      <div className="space-y-4">
        {filteredNotifications.map(notification => (
          <div 
            key={notification._id} 
            className={`
              flex items-start p-4 rounded-lg shadow-md 
              ${notification.isRead ? 'bg-gray-100' : 'bg-white border-2 border-blue-100'}
            `}
          >
            <div className="mr-4">
              <NotificationBadge type={notification.type} />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-800">
                {notification.title}
              </h3>
              <p className="text-gray-600 mb-2">
                {notification.message}
              </p>
              <div className="text-sm text-gray-500">
                {new Date(notification.createdAt).toLocaleString()}
              </div>
            </div>
            {!notification.isRead && (
              <button 
                onClick={() => handleMarkAsRead(notification._id)}
                className="ml-4 text-sm text-blue-600 hover:underline"
              >
                Mark as Read
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default NotificationsPage;