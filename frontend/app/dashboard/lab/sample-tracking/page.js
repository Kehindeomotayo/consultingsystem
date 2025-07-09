'use client';

import { useState } from 'react';
import RequireAuth from '@/components/RequireAuth';
import Navbar from '@/components/Dashboard/common/Navbar';
import Sidebar from '@/components/Dashboard/common/Sidebar';
import SampleTrackingSection from '@/components/Dashboard/lab/SampleTrackingSection';

export default function SampleTrackingPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <main className="p-4 space-y-6">
      <SampleTrackingSection />
    </main>
  );
}
