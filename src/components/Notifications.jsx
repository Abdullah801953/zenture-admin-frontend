import React, { useState } from 'react';
import { Filter, Bell, CheckCircle, Circle, Calendar, Clock, Send } from 'lucide-react';

const Notifications = () => {
  const [filter, setFilter] = useState('all');
  const [notificationTitle, setNotificationTitle] = useState('');
  const [targetAudience, setTargetAudience] = useState('');
  const [scheduleType, setScheduleType] = useState('now');
  const [scheduledDate, setScheduledDate] = useState('');
  const [scheduledTime, setScheduledTime] = useState('');

  const notifications = [
    {
      id: 1,
      title: 'System Maintenance',
      message: 'Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua.',
      date: '2023-09-20 14:30',
      read: true,
      rating: 4.7,
      reviews: 120
    },
    {
      id: 2,
      title: 'New Feature Update',
      message: 'Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua.',
      date: '2023-09-19 10:15',
      read: false,
      rating: 4.7,
      reviews: 2365
    },
    // Add more notifications as needed
  ];

  const publishNotification = () => {
    // Handle notification publishing logic here
    console.log('Publishing notification:', {
      title: notificationTitle,
      audience: targetAudience,
      schedule: scheduleType,
      date: scheduledDate,
      time: scheduledTime
    });
  };

  return (
    <div className="space-y-6">
      {/* New Notification Section */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-medium text-gray-900 mb-4">New Notification</h2>
        <p className="text-sm text-gray-600 mb-6">Craft and dispatch a new notification to your selected audience.</p>
        
        <div className="mb-6">
          <label htmlFor="notification-title" className="block text-sm font-medium text-gray-700 mb-2">
            Notification Title
          </label>
          <input
            type="text"
            id="notification-title"
            value={notificationTitle}
            onChange={(e) => setNotificationTitle(e.target.value)}
            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            placeholder="Enter notification title"
          />
        </div>

        <div className="mb-6">
          <label htmlFor="target-audience" className="block text-sm font-medium text-gray-700 mb-2">
            Target Audience
          </label>
          <textarea
            id="target-audience"
            value={targetAudience}
            onChange={(e) => setTargetAudience(e.target.value)}
            rows={3}
            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            placeholder="Describe your target audience"
          />
        </div>

        <div className="mb-6">
          <h3 className="text-md font-medium text-gray-700 mb-3">Schedule</h3>
          <div className="flex space-x-4 mb-4">
            <label className="flex items-center">
              <input
                type="radio"
                name="schedule"
                checked={scheduleType === 'now'}
                onChange={() => setScheduleType('now')}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
              />
              <span className="ml-2 text-sm text-gray-700">Send Now</span>
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                name="schedule"
                checked={scheduleType === 'later'}
                onChange={() => setScheduleType('later')}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
              />
              <span className="ml-2 text-sm text-gray-700">Schedule for Later</span>
            </label>
          </div>

          {scheduleType === 'later' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="date"
                    value={scheduledDate}
                    onChange={(e) => setScheduledDate(e.target.value)}
                    className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Time</label>
                <div className="relative">
                  <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="time"
                    value={scheduledTime}
                    onChange={(e) => setScheduledTime(e.target.value)}
                    className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        <button
          onClick={publishNotification}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
        >
          <Send size={16} className="mr-2" />
          Publish Notification
        </button>
      </div>

      {/* Notifications List Section */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b border-gray-200 flex justify-between items-center">
          <h2 className="text-lg font-medium text-gray-900">Notifications</h2>
          
          <div className="flex items-center space-x-2">
            <Filter size={16} className="text-gray-400" />
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
            >
              <option value="all">All</option>
              <option value="read">Read</option>
              <option value="unread">Unread</option>
            </select>
          </div>
        </div>

        <div className="divide-y divide-gray-200">
          {notifications.map((notification) => (
            <div key={notification.id} className="p-6">
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center space-x-3">
                  <Bell size={20} className="text-blue-600" />
                  <h3 className="text-md font-medium text-gray-900">{notification.title}</h3>
                  {notification.read ? (
                    <CheckCircle size={16} className="text-green-500" />
                  ) : (
                    <Circle size={16} className="text-blue-500" />
                  )}
                </div>
                <span className="text-sm text-gray-500">{notification.date}</span>
              </div>
              
              <p className="text-sm text-gray-600 mb-4">{notification.message}</p>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center">
                    <span className="text-sm font-medium text-gray-900">{notification.rating}</span>
                    <span className="text-sm text-gray-500 ml-1">({notification.reviews} reviews)</span>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <button className="text-blue-600 hover:text-blue-800 text-sm">
                    View Details
                  </button>
                  <button className="text-red-600 hover:text-red-800 text-sm">
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 border-t border-gray-200 flex justify-center">
          <button className="text-blue-600 hover:text-blue-800 font-medium">
            View More
          </button>
        </div>
      </div>
    </div>
  );
};

export default Notifications;