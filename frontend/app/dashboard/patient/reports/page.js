'use client';

import { useState } from 'react';
import Navbar from '@/components/Dashboard/common/Navbar';
import Sidebar from '@/components/Dashboard/common/Sidebar';
import QuickActions from '@/components/Dashboard/patient/QuickActions';
import MedicalReports from '@/components/Dashboard/patient/MedicalReports';

import RequireAuth from '@/components/RequireAuth';

export default function PatientReports() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <RequireAuth role="patient">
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
    </RequireAuth>
  );
}
