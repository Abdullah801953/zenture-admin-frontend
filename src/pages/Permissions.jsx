import React from 'react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';

const Permissions = () => {
  const permissions = [
    { name: 'Dashboard', enabled: false },
    { name: 'User Management', enabled: true },
    { name: 'Vendor Management', enabled: false },
    { name: 'Order Analytics', enabled: false },
    { name: 'Payment Management', enabled: true },
    { name: 'Notifications', enabled: false },
    { name: 'Settings', enabled: false },
    { name: 'Logout', enabled: false },
  ];

  const users = [
    {
      name: 'Jatin Sharma',
      email: 'jatinsharma@123gmail.com',
      status: 'Active'
    },
    // Add more users as needed
  ];

  return (
    <div className="flex">
      <Sidebar activePage="permissions" />
      <div className="ml-64 flex-1 min-h-screen bg-gray-100">
        <Header title="Permissions" />
        <main className="p-6">
          <div className="bg-white rounded-lg shadow p-6 mb-6">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Download List</h2>
            <div className="space-y-2">
              {permissions.map((permission, index) => (
                <div key={index} className="flex items-center">
                  <input
                    type="checkbox"
                    checked={permission.enabled}
                    onChange={() => {}}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <label className="ml-2 block text-sm text-gray-900">
                    {permission.name}
                  </label>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-lg font-medium text-gray-900">User Permissions</h2>
            </div>
            
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email ID</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Permissions</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {users.map((user, index) => (
                    <tr key={index}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{user.name}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.email}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Permissions</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                          {user.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        <div className="flex space-x-2">
                          <button className="text-blue-600 hover:text-blue-900">View</button>
                          <button className="text-green-600 hover:text-green-900">Edit</button>
                          <button className="text-red-600 hover:text-red-900">Delete</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Permissions;