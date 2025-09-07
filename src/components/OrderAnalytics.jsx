import React from 'react';
import { Search } from 'lucide-react';

const OrderAnalytics = () => {
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-lg font-medium text-gray-900 mb-4">Overview of orders and returns</h2>
      
      <div className="relative mb-6">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-gray-400" />
        </div>
        <input
          type="text"
          className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
          placeholder="Search orders"
        />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="bg-gray-50 p-4 rounded-lg">
          <h3 className="font-medium text-gray-700 mb-2">Total Orders</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-600">Fullfilled Orders</p>
              <p className="text-xl font-bold">1,250</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Orders in Transit</p>
              <p className="text-xl font-bold">100</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Returns Initiated</p>
              <p className="text-xl font-bold">75</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Returns Completed</p>
              <p className="text-xl font-bold">60</p>
            </div>
          </div>
        </div>
        
        <div className="bg-gray-50 p-4 rounded-lg">
          <h3 className="font-medium text-gray-700 mb-2">Return Rate</h3>
          <p className="text-3xl font-bold">5%</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="bg-gray-50 p-4 rounded-lg">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-medium text-gray-700">Orders Over Time</h3>
            <span className="text-sm text-green-600">Last 30 Days +10%</span>
          </div>
          <p className="text-2xl font-bold">1,250</p>
          {/* Chart would go here */}
          <div className="h-40 bg-gray-200 rounded mt-4 flex items-center justify-center">
            Orders Chart Placeholder
          </div>
        </div>
        
        <div className="bg-gray-50 p-4 rounded-lg">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-medium text-gray-700">Returns Over Time</h3>
            <span className="text-sm text-red-600">Last 30 Days -5%</span>
          </div>
          <p className="text-2xl font-bold">75</p>
          {/* Chart would go here */}
          <div className="h-40 bg-gray-200 rounded mt-4 flex items-center justify-center">
            Returns Chart Placeholder
          </div>
        </div>
      </div>
      
      <div className="flex justify-center">
        <button className="text-blue-600 hover:text-blue-800 font-medium">
          View More
        </button>
      </div>
    </div>
  );
};

export default OrderAnalytics;