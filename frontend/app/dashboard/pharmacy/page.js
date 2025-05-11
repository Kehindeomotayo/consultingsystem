'use client';

import { useState } from 'react';
import Sidebar from '@/components/Dashboard/pharmacy/Sidebar';
import PharmacyOverview from '@/components/Dashboard/pharmacy/PharmacyOverview';
import PrescriptionHistory from '@/components/Dashboard/pharmacy/PrescriptionHistory';
import Orders from '@/components/Dashboard/pharmacy/Orders';
import Notifications from '@/components/Dashboard/pharmacy/Notifications';
import Navbar from '@/components/Dashboard/pharmacy/Navbar';
import PharmacyProfile from '@/components/Dashboard/pharmacy/PharmacyProfile';
export default function PharmacyDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-gray-100 text-black">
      {/* Sidebar Component */}
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
            <div className="flex flex-col flex-1 w-full">
              <Navbar setSidebarOpen={setSidebarOpen} />
        {/* Content Sections */}
        <main className="p-4 space-y-6">
          <PharmacyProfile/>
          <PharmacyOverview />
          <PrescriptionHistory />
          <Orders />
          <Notifications />
        </main>
      </div>
    </div>
  );
}
