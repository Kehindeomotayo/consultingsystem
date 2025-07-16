'use client';

import { X } from 'lucide-react';
import Image from 'next/image';

export default function UserModal({ user, onClose }) {

  const getAvatarUrl = (avatarPath) => {
    if (!avatarPath) return '/images/patient1.jpg';
    if (avatarPath.startsWith('http')) return avatarPath;
    return `${process.env.NEXT_PUBLIC_BACKEND_URL}${avatarPath}`;
  };

  return (
    <div
      className="fixed inset-0 bg-black/30 backdrop-blur-sm flex justify-center items-center z-50"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white max-w-3xl w-full rounded-lg p-6 relative shadow-lg overflow-y-auto max-h-[90vh]"
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-600 hover:text-black">
          <X size={22} />
        </button>

        <div className="text-center">
          <Image
            src={getAvatarUrl(user.avatar)}
            alt={user.firstName}
            width={100}
            height={100}
            className="rounded-full mx-auto shadow mb-4"
          />
          {user.firstName && user.lastName ? (
            <h2 className="text-xl font-semibold">{user.firstName} {user.lastName}</h2>
          ) : (<h2 className="text-xl font-semibold">{user.name} </h2>
          )}
          <p className="text-sm text-gray-600">{user.email}</p>
          <p className="text-sm text-gray-500">{user.phone}</p>
          <span className="inline-block mt-2 px-3 py-1 text-xs rounded-full bg-blue-100 text-blue-700">
            {user.role}
          </span>
          <span className={`ml-2 px-3 py-1 text-xs rounded-full ${user.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
            }`}>
            {user.status}
          </span>
        </div>

        <div className="mt-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Admin Actions</h3>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => alert(`Deactivating ${user.name}`)}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded text-sm"
            >
              Deactivate
            </button>
            <button
              onClick={() => alert(`Verifying ${user.name}`)}
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded text-sm"
            >
              Verify
            </button>
            <button
              onClick={() => alert(`Sending warning to ${user.name}`)}
              className="bg-yellow-400 hover:bg-yellow-500 text-black px-4 py-2 rounded text-sm"
            >
              Send Warning
            </button>
            <button
              onClick={() => alert(`Deleting user ${user.name}`)}
              className="bg-gray-800 hover:bg-black text-white px-4 py-2 rounded text-sm"
            >
              Delete User
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
