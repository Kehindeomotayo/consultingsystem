'use client';

import { useState } from 'react';
import Navbar from '@/components/Dashboard/lab/Navbar';
import Sidebar from '@/components/Dashboard/lab/Sidebar';
import LabProfileSettings from '@/components/Dashboard/lab/LabProfileSettings';
export default function DoctorProfilesection() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-gray-100 text-black">
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      <div className="flex flex-col flex-1 w-full">
        <Navbar setSidebarOpen={setSidebarOpen} />
        <main className="p-4 space-y-6">
          <LabProfileSettings/>
        </main>
      </div>
    </div>
  );
}
