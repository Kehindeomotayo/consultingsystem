'use client';

import { Home, Calendar, FileText, MessageSquare } from 'lucide-react';
import clsx from 'clsx';

export default function Sidebar({ sidebarOpen, setSidebarOpen }) {
  return (
    <aside
      className={clsx(
        'bg-gray-400 shadow-md w-64 p-4 space-y-4 fixed inset-y-0 z-40 transform md:relative md:translate-x-0 transition-transform',
        { '-translate-x-full': !sidebarOpen, 'translate-x-0': sidebarOpen }
      )}
    >
      <div className="flex justify-between items-center md:hidden">
        <h2 className="font-bold text-lg">Patient Dashboard</h2>
        <button onClick={() => setSidebarOpen(false)}>X</button>
      </div>
      <nav>
        <ul className="space-y-3">
          <li className="flex items-center space-x-2 hover:bg-gray-300 p-2 rounded cursor-pointer">
            <Home className="w-5" />
            <span>Home</span>
          </li>
          <li className="flex items-center space-x-2 hover:bg-gray-300 p-2 rounded cursor-pointer">
            <Calendar className="w-5" />
            <span>Appointments</span>
          </li>
          <li className="flex items-center space-x-2 hover:bg-gray-300 p-2 rounded cursor-pointer">
            <FileText className="w-5" />
            <span>Test Results</span>
          </li>
          <li className="flex items-center space-x-2 hover:bg-gray-300 p-2 rounded cursor-pointer">
            <FileText className="w-5" />
            <span>Reports</span>
          </li>
          <li className="flex items-center space-x-2 hover:bg-gray-300 p-2 rounded cursor-pointer">
            <MessageSquare className="w-5" />
            <span>Messages</span>
          </li>
        </ul>
      </nav>
    </aside>
  );
}
