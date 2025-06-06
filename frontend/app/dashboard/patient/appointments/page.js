'use client';

import { useState } from 'react';
import Navbar from '@/components/Dashboard/patient/Navbar';
import Sidebar from '@/components/Dashboard/patient/Sidebar';
// import QuickActions from '@/components/Dashboard/patient/QuickActions';
// import DoctorSelection from '@/components/Dashboard/patient/DoctorSelection';
import ConsultationWindow from '@/components/Dashboard/patient/ConsultationWindow';
import DoctorList from '@/components/Dashboard/patient/DoctorList';
import GeneralConsultationForm from '@/components/Dashboard/patient/GeneralConsultationForm';

export default function BookAppointmentsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState('');

  return (
    <div className="flex min-h-screen bg-gray-100 text-black">
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      <div className="flex flex-col flex-1 w-full">
        <Navbar setSidebarOpen={setSidebarOpen} />
        <main className="p-4 space-y-6">
          {/* <QuickActions /> */}
          <GeneralConsultationForm/>
          <DoctorList />
          {/* <DoctorSelection selectedDoctor={selectedDoctor} setSelectedDoctor={setSelectedDoctor} /> */}
          <ConsultationWindow selectedDoctor={selectedDoctor} />          
        </main>
      </div>
    </div>
  );
}
