import React from 'react';
import { ArrowUp } from 'lucide-react';

const DashboardCards = () => {
  const cards = [
    { title: 'Vendor Requests', value: 13, link: 'View More' },
    { title: 'Active Vendors', value: 25, link: 'View More' },
    { title: 'Slow moving Products', value: 8, link: 'View More' },
    { title: 'Daily Order', value: '235 ↑', link: null },
    { title: 'Total Vendors', value: 59, link: 'View More' },
    { title: 'Total Listed Brands', value: 110, link: 'View More' },
    { title: 'Fast Moving Product', value: 42, link: 'View More' },
    { title: 'Total customers', value: '3,632', link: 'View More' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((card, index) => (
        <div key={index} className="bg-white rounded-lg shadow p-6">
          <h3 className="text-gray-600 text-sm font-medium">{card.title}</h3>
          <div className="flex items-center justify-between mt-2">
            <p className="text-2xl font-bold text-gray-900">{card.value}</p>
            {card.link && (
              <a href="#" className="text-blue-600 text-sm hover:underline">
                {card.link}
              </a>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default DashboardCards;