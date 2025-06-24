'use client';

import { useState } from 'react';
import RequireAuth from '@/components/RequireAuth';

import Navbar from '@/components/Dashboard/common/Navbar';
import Sidebar from '@/components/Dashboard/common/Sidebar';
import SummaryCards from '@/components/Dashboard/doctor/DoctorSummaryCards';
// import UpcomingAppointments from '@/components/Dashboard/doctor/UpcomingAppointments';
// import RecentConsultations from '@/components/Dashboard/doctor/RecentConsultations';
// import NotificationsPanel from '@/components/Dashboard/doctor/NotificationsPanel';
// import QuickActions from '@/components/Dashboard/doctor/QuickActions';
// import PatientActivity from '@/components/Dashboard/doctor/PatientActivity';
import DoctorProfile from '@/components/Dashboard/doctor/DoctorProfile';

export default function DoctorDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <RequireAuth requiredRole="doctor">
      <div className="flex min-h-screen bg-gray-100 text-black">
        <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} role="doctor" />
        <div className="flex flex-col flex-1 w-full">
          <Navbar setSidebarOpen={setSidebarOpen} role="doctor" />
          <main className="p-4 space-y-6">
            <SummaryCards />
            <DoctorProfile />
            
            {/* <QuickActions /> */}
            {/* <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <UpcomingAppointments />
              <NotificationsPanel />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <RecentConsultations />
              <PatientActivity />
            </div> */}
          </main>
        </div>
      </div>
    </RequireAuth>
  );
}
