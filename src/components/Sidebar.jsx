import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  ShoppingBag, 
  CreditCard, 
  Bell, 
  Settings, 
  LogOut 
} from 'lucide-react';
import LogoutDialog from './LogoutDialog';

const Sidebar = ({ activePage }) => {
  const [isLogoutDialogOpen, setIsLogoutDialogOpen] = useState(false);

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'user-management', label: 'User Management', icon: Users },
    { id: 'vendor-management', label: 'Vendor Management', icon: ShoppingBag },
    { id: 'order-analytics', label: 'Order Analytics', icon: CreditCard },
    { id: 'payment-management', label: 'Payment Management', icon: CreditCard },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const handleLogoutClick = (e) => {
    e.preventDefault();
    setIsLogoutDialogOpen(true);
  };

  const handleLogoutConfirm = () => {
    // Handle logout logic here
    console.log('User logged out');
    setIsLogoutDialogOpen(false);
  };

  const handleLogoutCancel = () => {
    setIsLogoutDialogOpen(false);
  };

  return (
    <>
      <div className="w-64 bg-gray-800 text-white h-screen fixed left-0 top-0">
        <div className="p-4 border-b border-gray-700">
          <h1 className="text-xl font-bold">Zentrue</h1>
        </div>
        <nav className="p-4">
          <ul className="space-y-2">
            {menuItems.map((item) => {
              const IconComponent = item.icon;
              return (
                <li key={item.id}>
                  <a
                    href={`/${item.id}`}
                    className={`flex items-center p-2 rounded-lg hover:bg-gray-700 ${
                      activePage === item.id ? 'bg-gray-700' : ''
                    }`}
                  >
                    <IconComponent size={20} className="mr-3" />
                    {item.label}
                  </a>
                </li>
              );
            })}
            <li>
              <a
                href="#logout"
                onClick={handleLogoutClick}
                className="flex items-center p-2 rounded-lg hover:bg-gray-700"
              >
                <LogOut size={20} className="mr-3" />
                Logout
              </a>
            </li>
          </ul>
        </nav>
      </div>

      <LogoutDialog
        isOpen={isLogoutDialogOpen}
        onClose={handleLogoutCancel}
        onConfirm={handleLogoutConfirm}
      />
    </>
  );
};

export default Sidebar;