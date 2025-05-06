'use client';

import { Home, Calendar, FileText, PillBottle, FolderArchive, MessageSquare } from 'lucide-react';
import clsx from 'clsx';
import Link from 'next/link';

export default function Sidebar({ sidebarOpen, setSidebarOpen }) {
  const patientLinks = [
    { name: 'Home', href: '/dashboard/patient', icon: Home },
    { name: 'Appointments', href: '/dashboard/patient/appointments', icon: Calendar },
    { name: 'Test Results', href: '/dashboard/patient/test-results', icon: FileText },
    { name: 'Prescription', href: '/dashboard/patient/prescription', icon: PillBottle },
    { name: 'Medical Reports', href: '/dashboard/patient/reports', icon: FolderArchive },
    { name: 'Messages', href: '/dashboard/patient/messages', icon: MessageSquare },
  ];

  return (
    <aside
      className={clsx(
        'bg-gray-400 shadow-md w-64 p-4 space-y-4 fixed inset-y-0 z-40 transform md:relative md:translate-x-0 transition-transform',
        { '-translate-x-full': !sidebarOpen, 'translate-x-0': sidebarOpen }
      )}
    >
      <div className="flex justify-between items-center md:hidden">
        <h2 className="font-bold text-lg">Patient Dashboard</h2>
        <button onClick={() => setSidebarOpen(false)} className="text-black font-bold">X</button>
      </div>
      <nav>
        <ul className="space-y-3">
          {patientLinks.map(({ name, href, icon: Icon }) => (
            <li key={name}>
              <Link
                href={href}
                className="flex items-center space-x-2 hover:bg-gray-300 p-2 rounded cursor-pointer text-black"
              >
                <Icon className="w-5 h-5" />
                <span>{name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
