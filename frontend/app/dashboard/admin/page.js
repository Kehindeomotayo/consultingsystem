'use client';

import Navbar from '@/components/Dashboard/admin/Navbar';
import Sidebar from '@/components/Dashboard/admin/Sidebar';
import SummaryCards from '@/components/Dashboard/admin/SummaryCards';
import AdminProfile from '@/components/Dashboard/admin/AdminProfile';
import UsersTable from '@/components/Dashboard/admin/UsersTable';
import { useState } from 'react';

export default function AdminDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-gray-100 text-black">
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      <div className="flex flex-col flex-1 w-full">
        <Navbar setSidebarOpen={setSidebarOpen} />
        <main className="p-4 space-y-6">
          <AdminProfile />
          <SummaryCards />
          <UsersTable />
        </main>
      </div>
    </div>
  );
}
