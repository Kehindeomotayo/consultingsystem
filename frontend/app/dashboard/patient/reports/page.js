'use client';

import { useState } from 'react';
import Navbar from '@/components/Dashboard/patient/Navbar';
import Sidebar from '@/components/Dashboard/patient/Sidebar';
import QuickActions from '@/components/Dashboard/patient/QuickActions';
import MedicalReports from '@/components/Dashboard/patient/MedicalReports';

export default function BookAppointmentsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-gray-100 text-black">
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      <div className="flex flex-col flex-1 w-full">
        <Navbar setSidebarOpen={setSidebarOpen} />
        <main className="p-4 space-y-6">
          <QuickActions />
          <MedicalReports />
        </main>
      </div>
    </div>
  );
}
