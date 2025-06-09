'use client';

import { useState } from 'react';
import Navbar from '@/components/Dashboard/common/Navbar';
import Sidebar from '@/components/Dashboard/common/Sidebar';
import PatientProfileEdit from '@/components/Dashboard/patient/PatientProfileEdit';
import RequireAuth from '@/components/RequireAuth';

export default function PatientProfilesection() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <RequireAuth role="patient">
      <div className="flex min-h-screen bg-gray-100 text-black">
        <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
        <div className="flex flex-col flex-1 w-full">
          <Navbar setSidebarOpen={setSidebarOpen} />
          <main className="p-4 space-y-6">
            <PatientProfileEdit />
          </main>
        </div>
      </div>
    </RequireAuth>
  );
}
