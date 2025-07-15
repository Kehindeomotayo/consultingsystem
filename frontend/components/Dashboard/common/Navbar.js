'use client';

import { useState } from 'react';
import { Menu, User, Settings, LogOut, Bell } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useLogout } from '@/hooks/useAuth';
import NotificationBell from '@/components/notificationBell';

export default function Navbar({ setSidebarOpen, role = 'patient' }) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const router = useRouter();

  const { mutate: logoutUser } = useLogout?.() || {};

  const notificationsMap = {
    doctor: [
      { id: 1, message: 'New message from patient John Doe.' },
      { id: 2, message: 'Test result available for Mary Johnson' },
      { id: 3, message: 'You have 2 new referrals' },
    ],
    patient: [
      { id: 1, message: 'Your appointment with Dr. Kofi is confirmed.' },
      { id: 2, message: 'New message from Dr. Wanjiku.' },
      { id: 3, message: 'Your test results are available.' },
    ],
    lab: [
      { id: 1, message: 'New test sample from John Doe is ready for processing.' },
      { id: 2, message: 'Test result for Jane Smith is completed and ready to view.' },
      { id: 3, message: 'Pending sample for Mark Johnson awaiting test.' },
    ],
  };

  const dashboardTitle = {
    doctor: 'Doctor Dashboard',
    patient: 'Patient Dashboard',
    lab: 'Laboratory Dashboard',
    pharmacy: 'Pharmacy Dashboard',
  };

  const notifications = notificationsMap[role] || [];

  const handleLogout = () => {
    if (logoutUser) logoutUser();
    router.push('/login');
  };

  return (
    <header className="bg-white shadow px-4 py-3 flex justify-between items-center">
      <button onClick={() => setSidebarOpen(true)} className="md:hidden">
        <Menu className="h-6 w-6" />
      </button>

      <h1 className="text-lg font-bold">{dashboardTitle[role] || 'Dashboard'}</h1>

      <div className="flex items-center space-x-4 relative">
        {/* Notification Bell */}
        {/* <div
          className="relative cursor-pointer"
          onClick={() => {
            setNotifOpen(!notifOpen);
            setDropdownOpen(false);
          }}
        > */}
        {/* <Bell className="h-6 w-6 text-gray-700" /> */}
        {/* {notifications.length > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
              {notifications.length}
            </span>
          )} */}

        {/* {notifOpen && (
            <div className="absolute right-0 mt-3 w-64 bg-white rounded-md shadow-lg z-50">
              <div className="max-h-60 overflow-y-auto">
                {notifications.map((notif) => (
                  <div
                    key={notif.id}
                    className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    {notif.message}
                  </div>
                ))}
              </div>
              <Link href={`/dashboard/${role}/notifications`}>
                <div className="text-center text-sm py-2 text-red-600 hover:bg-gray-100 cursor-pointer">
                  View All
                </div>
              </Link>
            </div>
          )} */}
        {/* </div> */}
        <NotificationBell userId={1} />

        {/* Profile Avatar and Dropdown */}
        <div className="relative">
          <Image
            width={32}
            height={32}
            src="/images/avatar.png"
            alt="Profile"
            className="h-8 w-8 rounded-full cursor-pointer"
            onClick={() => {
              setDropdownOpen(!dropdownOpen);
              setNotifOpen(false);
            }}
          />
          {dropdownOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg z-50">
              <ul className="text-sm text-gray-700">
                {role !== 'admin' && (
                  <li>
                    <Link
                      href={`/dashboard/${role}/profile`}
                      className="flex items-center px-4 py-2 hover:bg-gray-100"
                    >
                      <User className="w-4 mr-2" />
                      View Profile
                    </Link>
                  </li>
                )}
                <li>
                  <Link
                    href={`/dashboard/${role}/settings`}
                    className="flex items-center px-4 py-2 hover:bg-gray-100"
                  >
                    <Settings className="w-4 mr-2" />
                    Settings
                  </Link>
                </li>
                <li>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left flex items-center px-4 py-2 hover:bg-gray-100"
                  >
                    <LogOut className="w-4 mr-2" />
                    Logout
                  </button>
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
