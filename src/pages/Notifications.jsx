import React from 'react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import Notifications from '../components/Notifications';

const NotificationsPage = () => {
  return (
    <div className="flex">
      <Sidebar activePage="notifications" />
      <div className="ml-64 flex-1 min-h-screen bg-gray-100">
        <Header title="Notifications" />
        <main className="p-6">
          <Notifications />
        </main>
      </div>
    </div>
  );
};

export default NotificationsPage;