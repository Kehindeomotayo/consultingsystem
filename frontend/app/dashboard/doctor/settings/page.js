'use client';

import { useState } from 'react';
import Navbar from '@/components/Dashboard/common/Navbar';
import Sidebar from '@/components/Dashboard/common/Sidebar';
import RequireAuth from '@/components/RequireAuth';

import DoctorProfileSettings from '@/components/Dashboard/doctor/DoctorProfileSettings';

export default function SettingsSection() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <main className="p-4 space-y-6">
      <DoctorProfileSettings />
    </main>
  );
}
