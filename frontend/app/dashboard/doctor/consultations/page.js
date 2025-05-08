'use client';

import { useState } from 'react';
import Navbar from '@/components/Dashboard/doctor/Navbar';
import Sidebar from '@/components/Dashboard/doctor/Sidebar';
import DoctorQuickActions from '@/components/Dashboard/doctor/QuickActions';
import PatientSelection from '@/components/Dashboard/doctor/PatientSelection';
import DoctorConsultationWindow from '@/components/Dashboard/doctor/ConsultationWindow';

export default function DoctorConsultationsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState('');

  return (
    <div className="flex min-h-screen bg-gray-50 text-black">
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      <div className="flex flex-col flex-1 w-full">
        <Navbar setSidebarOpen={setSidebarOpen} />
        <main className="p-4 space-y-6">
          <DoctorQuickActions />
          <PatientSelection selectedPatient={selectedPatient} setSelectedPatient={setSelectedPatient} />
          <DoctorConsultationWindow selectedPatient={selectedPatient} />
        </main>
      </div>
    </div>
  );
}
