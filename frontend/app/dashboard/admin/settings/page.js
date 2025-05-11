'use client';

import { useState } from 'react';
import Navbar from '@/components/Dashboard/admin/Navbar';
import Sidebar from '@/components/Dashboard/admin/Sidebar';
import AdminProfileSettings from '@/components/Dashboard/admin/AdminProfileSettings';
export default function DoctorProfilesection() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-gray-100 text-black">
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      <div className="flex flex-col flex-1 w-full">
        <Navbar setSidebarOpen={setSidebarOpen} />
        <main className="p-4 space-y-6">
          <AdminProfileSettings/>
        </main>
      </div>
    </div>
  );
}
