'use client';

import { useState } from 'react';
import Navbar from '@/components/Dashboard/common/Navbar';
import Sidebar from '@/components/Dashboard/common/Sidebar';
import RequireAuth from '@/components/RequireAuth';

import Forum from '@/components/Dashboard/doctor/Forum';

export default function ForumPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <RequireAuth requiredRole="doctor">
      <div className="flex min-h-screen bg-gray-100 text-black">
        <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} role="doctor" />
        <div className="flex flex-col flex-1 w-full">
          <Navbar setSidebarOpen={setSidebarOpen} role="doctor" />
          <main className="p-4 space-y-6">
            <Forum />
          </main>
        </div>
      </div>
    </RequireAuth>
  );
}
