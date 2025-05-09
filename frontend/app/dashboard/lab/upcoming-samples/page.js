'use client';

import { useState } from 'react';
import Navbar from '@/components/Dashboard/lab/Navbar';
import Sidebar from '@/components/Dashboard/lab/Sidebar';
import UpcomingSamplesSection from '@/components/Dashboard/lab/UpcomingSamplesSection';

export default function UpcomingSamplesPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-gray-100 text-black">
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      <div className="flex flex-col flex-1 w-full">
        <Navbar setSidebarOpen={setSidebarOpen} />
        <main className="p-4 space-y-6">
          <UpcomingSamplesSection />
        </main>
      </div>
    </div>
  );
}
