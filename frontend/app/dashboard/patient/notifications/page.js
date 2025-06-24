'use client';

import { useState } from 'react';
import Navbar from '@/components/Dashboard/common/Navbar';
import Sidebar from '@/components/Dashboard/common/Sidebar';
import QuickActions from '@/components/Dashboard/patient/QuickActions';
import Notification from '@/components/Dashboard/patient/Notification';
import RequireAuth from '@/components/RequireAuth';

export default function NotificationsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <RequireAuth requiredRole="patient">
      <div className="flex min-h-screen bg-gray-100 text-black">
        <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} role="patient" />
        <div className="flex flex-col flex-1 w-full">
          <Navbar setSidebarOpen={setSidebarOpen} role="patient" />
          <main className="p-4 space-y-6">
            {/* <QuickActions /> */}
            <Notification />
          </main>
        </div>
      </div>
    </RequireAuth>
  );
}