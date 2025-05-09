'use client';

import { useState } from 'react';
import Navbar from '@/components/Dashboard/pharmacy/Navbar';
import Sidebar from '@/components/Dashboard/pharmacy/Sidebar';
import PharmacyProfileEdit from '@/components/Dashboard/pharmacy/PharmacyProfileEdit';
export default function PatientProfilesection() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-gray-100 text-black">
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      <div className="flex flex-col flex-1 w-full">
        <Navbar setSidebarOpen={setSidebarOpen} />
        <main className="p-4 space-y-6">
          <PharmacyProfileEdit/>
        </main>
      </div>
    </div>
  );
}
