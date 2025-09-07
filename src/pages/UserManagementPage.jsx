import React from 'react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import UserManagement from '../components/UserManagement';

const UserManagementPage = () => {
  return (
    <div className="flex">
      <Sidebar activePage="user-management" />
      <div className="ml-64 flex-1 min-h-screen bg-gray-100">
        <Header title="User Management" />
        <main className="p-6">
          <UserManagement />
        </main>
      </div>
    </div>
  );
};

export default UserManagementPage;