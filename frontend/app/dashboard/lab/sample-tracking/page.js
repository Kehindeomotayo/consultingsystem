'use client';

import { useState } from 'react';
import RequireAuth from '@/components/RequireAuth';
import Navbar from '@/components/Dashboard/common/Navbar'; 
import Sidebar from '@/components/Dashboard/common/Sidebar';
import SampleTrackingSection from '@/components/Dashboard/lab/SampleTrackingSection';

export default function SampleTrackingPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <RequireAuth requiredRole="lab">
      <div className="flex min-h-screen bg-gray-100 text-black">
        <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} role="lab" />
        <div className="flex flex-col flex-1 w-full">
          <Navbar setSidebarOpen={setSidebarOpen} role="lab" />
          <main className="p-4 space-y-6">
            <SampleTrackingSection />
          </main>
        </div>
      </div>
    </RequireAuth>
  );
}
