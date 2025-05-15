'use client';
import { useState } from 'react';
import { Menu, User, Settings, LogOut, Bell } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

export default function Navbar({ setSidebarOpen }) {
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [notifOpen, setNotifOpen] = useState(false);

    const notifications = [
        { id: 1, message: 'Your appointment with Dr. Kofi is confirmed..' },
        { id: 2, message: 'New message from Dr. Wanjiku.' },
        { id: 3, message: 'Your test results are available.' },
    ];

    return (
        <header className="bg-white shadow px-4 py-3 flex justify-between items-center">
            <button onClick={() => setSidebarOpen(true)} className="md:hidden">
                <Menu className="h-6 w-6" />
            </button>

            <h1 className="text-lg font-bold">Patient Dashboard</h1>

            <div className="flex items-center space-x-4 relative">
                {/* Notification Bell */}
                <div
                    className="relative cursor-pointer"
                    onClick={() => {
                        setNotifOpen(!notifOpen);
                        setDropdownOpen(false);
                    }}
                >

                    <Bell className="h-6 w-6 text-gray-700" />
                    {notifications.length > 0 && (
                        <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                            {notifications.length}
                        </span>
                    )}

                    {/* Notification Dropdown */}
                    {notifOpen && (
                        <div className="absolute right-0 mt-3 w-64 bg-white rounded-md shadow-lg z-50">
                            <div className="max-h-60 overflow-y-auto">
                                {notifications.map((notif) => (
                                    <div
                                        key={notif.id}
                                        className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-400 border-b border-none"
                                    >
                                        {notif.message}
                                    </div>
                                ))}
                            </div>

                            {/* View All Link */}
                            <Link href="/dashboard/patient/notifications">
                                <div className="text-center text-sm py-2 text-red-600 hover:bg-gray-500 cursor-pointer">
                                    View All
                                </div>
                            </Link>
                        </div>
                    )}
                </div>

                {/* Profile Avatar and Dropdown */}
                <div className="relative">
                    <Image
                        src="/images/avatar.png"
                        alt="Profile"
                        width={32}
                        height={32}
                        className="h-8 w-8 rounded-full cursor-pointer"
                        onClick={() => {
                            setDropdownOpen(!dropdownOpen);
                            setNotifOpen(false);
                        }}
                    />
                    {dropdownOpen && (
                        <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg z-50">
                            <ul className="text-sm text-gray-700">
                                <li>
                                    <Link href="/dashboard/patient/profile" className="px-4 py-2 hover:bg-gray-400 flex items-center">
                                        <User className="w-4 mr-2" />
                                        View Profile
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/dashboard/patient/settings" className="px-4 py-2 hover:bg-gray-400 flex items-center">
                                        <Settings className="w-4 mr-2" />
                                        Settings
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/" className="px-4 py-2 hover:bg-gray-400 flex items-center">
                                        <LogOut className="w-4 mr-2" />
                                        Logout
                                    </Link>
                                </li>
                            </ul>
                        </div>

                    )}
                </div>
            </div>
        </header>
    );
}
