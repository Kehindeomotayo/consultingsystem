'use client';

import { useState } from 'react';
import RequireAuth from '@/components/RequireAuth';
import Navbar from '@/components/Dashboard/common/Navbar';
import Sidebar from '@/components/Dashboard/common/Sidebar';
import TestResultsSection from '@/components/Dashboard/lab/TestResultsSection';

export default function TestResultsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <RequireAuth requiredRole="lab">
      <div className="flex min-h-screen bg-gray-100 text-black">
        <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} role="lab" />
        <div className="flex flex-col flex-1 w-full">
          <Navbar setSidebarOpen={setSidebarOpen} role="lab" />
          <main className="p-4 space-y-6">
            <TestResultsSection />
          </main>
        </div>
      </div>
    </RequireAuth>
  );
}
