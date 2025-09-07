import React from 'react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import DashboardCards from '../components/DashboardCards';

const Dashboard = () => {
  return (
    <div className="flex">
      <Sidebar activePage="dashboard" />
      <div className="ml-64 flex-1 min-h-screen bg-gray-100">
        <Header title="Dashboard" />
        <main className="p-6">
          <DashboardCards />
        </main>
      </div>
    </div>
  );
};

export default Dashboard;