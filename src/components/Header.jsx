import React from 'react';
import { Bell, User, ChevronDown } from 'lucide-react';

const Header = ({ title }) => {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="flex justify-between items-center px-6 py-4">
        <h1 className="text-2xl font-semibold text-gray-900">{title}</h1>
        
        <div className="flex items-center space-x-4">
          <button className="relative p-1 text-gray-400 hover:text-gray-500">
            <Bell size={20} />
            <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-400"></span>
          </button>
          
          <div className="flex items-center">
            <div className="h-8 w-8 rounded-full bg-gray-300 flex items-center justify-center mr-2">
              <User size={16} className="text-gray-600" />
            </div>
            <span className="text-sm font-medium text-gray-700">Admin</span>
            <ChevronDown size={16} className="text-gray-400 ml-1" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;