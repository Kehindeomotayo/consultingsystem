'use client';

import { useState } from 'react';
import UserModal from './UserModal';

const users = [
  {
    id: 1,
    name: 'John Doe',
    email: 'john@example.com',
    role: 'Patient',
    status: 'Active',
    phone: '+254712345678',
    image: '/images/patient1.jpg',
  },
  {
    id: 2,
    name: 'Jane Smith',
    email: 'jane@clinic.com',
    role: 'Doctor',
    status: 'Pending',
    phone: '+254798765432',
    image: '/images/patient2.jpg',
  },
  {
    id: 3,
    name: 'Pharm Lab',
    email: 'pharm@pharmacy.com',
    role: 'Pharmacy',
    status: 'Active',
    phone: '+254765432198',
    image: '/images/patient3.jpg',
  },
  {
    id: 4,
    name: 'Admin User',
    email: 'admin@system.com',
    role: 'Admin',
    status: 'Active',
    phone: '+254701112233',
    image: '/images/patient4.jpg',
  },
  {
    id: 5,
    name: 'John Doe',
    email: 'john@example.com',
    role: 'Patient',
    status: 'Active',
    phone: '+254712345678',
    image: '/images/patient1.jpg',
  },
  {
    id: 6,
    name: 'Jane Smith',
    email: 'jane@clinic.com',
    role: 'Doctor',
    status: 'Pending',
    phone: '+254798765432',
    image: '/images/patient2.jpg',
  },
  {
    id: 7,
    name: 'Pharm Lab',
    email: 'pharm@pharmacy.com',
    role: 'Pharmacy',
    status: 'Active',
    phone: '+254765432198',
    image: '/images/patient3.jpg',
  },
  {
    id: 8,
    name: 'Admin User',
    email: 'admin@system.com',
    role: 'Admin',
    status: 'Active',
    phone: '+254701112233',
    image: '/images/patient4.jpg',
  },
];

export default function UsersList() {
  const [selectedUser, setSelectedUser] = useState(null);

  return (
    <div className="space-y-4 p-4">
      <h1 className="text-2xl font-semibold">All Users</h1>

      <div className="overflow-x-auto shadow-md rounded-lg">
        <table className="min-w-full bg-white text-sm">
          <thead>
            <tr className="bg-gray-100 text-left text-xs uppercase text-gray-600 tracking-wider">
              <th className="px-4 py-3">#</th>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Role</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="text-gray-700">
            {users.map((user, index) => (
              <tr key={user.id} className="border-t">
                <td className="px-4 py-3">{index + 1}</td>
                <td className="px-4 py-3 font-medium">{user.name}</td>
                <td className="px-4 py-3">{user.email}</td>
                <td className="px-4 py-3">{user.role}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                    user.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {user.status}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button
                    onClick={() => setSelectedUser(user)}
                    className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 text-xs"
                  >
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedUser && (
        <UserModal user={selectedUser} onClose={() => setSelectedUser(null)} />
      )}
    </div>
  );
}
