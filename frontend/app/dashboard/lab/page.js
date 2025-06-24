'use client';

import { useState } from 'react';
import RequireAuth from '@/components/RequireAuth';
import Navbar from '@/components/Dashboard/common/Navbar';
import Sidebar from '@/components/Dashboard/common/Sidebar';
import LabSummaryCards from '@/components/Dashboard/lab/LabSummaryCards';
// import UpcomingSamples from '@/components/Dashboard/lab/UpcomingSamples';
// import RecentTestResults from '@/components/Dashboard/lab/RecentTestResults';
// import NotificationsPanel from '@/components/Dashboard/lab/NotificationsPanel';
import LabProfile from '@/components/Dashboard/lab/LabProfile';

export default function LabDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <RequireAuth requiredRole="lab">
      <div className="flex min-h-screen bg-gray-100 text-black">
        <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} role="lab" />

        <div className="flex flex-col flex-1 w-full">
          <Navbar setSidebarOpen={setSidebarOpen} role="lab" />

          <main className="p-4 space-y-6">
            <LabSummaryCards />
            <LabProfile />
            
            {/* <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <UpcomingSamples />
              <RecentTestResults />
            </div>
            <NotificationsPanel /> */}
          </main>
        </div>
      </div>
    </RequireAuth>
  );
}
