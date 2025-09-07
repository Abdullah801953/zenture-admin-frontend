import React from 'react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import OrderAnalytics from '../components/OrderAnalytics';

const OrderAnalyticsPage = () => {
  return (
    <div className="flex">
      <Sidebar activePage="order-analytics" />
      <div className="ml-64 flex-1 min-h-screen bg-gray-100">
        <Header title="Order Analytics" />
        <main className="p-6">
          <OrderAnalytics />
        </main>
      </div>
    </div>
  );
};

export default OrderAnalyticsPage;