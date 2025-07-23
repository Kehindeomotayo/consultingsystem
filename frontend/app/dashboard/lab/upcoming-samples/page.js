'use client';

import { useState } from 'react';
import RequireAuth from '@/components/RequireAuth';
import Navbar from '@/components/Dashboard/common/Navbar';
import Sidebar from '@/components/Dashboard/common/Sidebar';
import UpcomingSamplesSection from '@/components/Dashboard/lab/UpcomingSamplesSection';

export default function UpcomingSamplesPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <main className="p-4 space-y-6">
      <UpcomingSamplesSection />
    </main>
  );
}
