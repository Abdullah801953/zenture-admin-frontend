import React from 'react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import PaymentManagement from '../components/PaymentManagement';

const PaymentManagementPage = () => {
  return (
    <div className="flex">
      <Sidebar activePage="payment-management" />
      <div className="ml-64 flex-1 min-h-screen bg-gray-100">
        <Header title="Payment Management" />
        <main className="p-6">
          <PaymentManagement />
        </main>
      </div>
    </div>
  );
};

export default PaymentManagementPage;