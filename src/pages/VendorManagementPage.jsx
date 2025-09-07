import React from 'react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import VendorManagement from '../components/VendorManagement';

const VendorManagementPage = () => {
  return (
    <div className="flex">
      <Sidebar activePage="vendor-management" />
      <div className="ml-64 flex-1 min-h-screen bg-gray-100">
        <Header title="Vendor Management" />
        <main className="p-6">
          <VendorManagement />
        </main>
      </div>
    </div>
  );
};

export default VendorManagementPage;