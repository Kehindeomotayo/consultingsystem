'use client';

import { useState } from 'react';
import Navbar from '@/components/Dashboard/doctor/Navbar';
import Sidebar from '@/components/Dashboard/doctor/Sidebar';

import Messages from '@/components/Dashboard/chat/MessagesPage';

export default function BookAppointmentsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-gray-100 text-black">
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      <div className="flex flex-col flex-1 w-full">
        <Navbar setSidebarOpen={setSidebarOpen} />
        <main className="p-4 space-y-6">
          {/* <QuickActions /> */}
          <Messages />
        </main>
      </div>
    </div>
  );
}
