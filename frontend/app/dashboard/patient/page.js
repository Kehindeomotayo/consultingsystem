'use client';

import { useState } from 'react';
import Navbar from '@/components/Dashboard/common/Navbar';
import Sidebar from '@/components/Dashboard/common/Sidebar';
import SummaryCards from '@/components/Dashboard/patient/PatientSummaryCards';
// import UpcomingAppointments from '@/components/Dashboard/patient/UpcomingAppointments';
// import RecentConsultations from '@/components/Dashboard/patient/RecentConsultations';
// import NotificationsPanel from '@/components/Dashboard/patient/NotificationsPanel';
// import QuickActions from '@/components/Dashboard/patient/QuickActions';
import PatientProfile from '@/components/Dashboard/patient/PatientProfile';
import RequireAuth from '@/components/RequireAuth';

export default function PatientDashboard() {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <RequireAuth requiredRole="patient">
            <div className="flex min-h-screen bg-gray-100 text-black">
                <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} role="patient" />

                <div className="flex flex-col flex-1 w-full">
                    <Navbar setSidebarOpen={setSidebarOpen} role="patient" />
                    <main className="p-4 space-y-6">
                        <SummaryCards />
                        <PatientProfile />                        
                        {/* <QuickActions /> */}
                        {/* <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <UpcomingAppointments />
                            <RecentConsultations />
                            <NotificationsPanel />
                        </div> */}
                    </main>
                </div>
            </div>
        </RequireAuth>
    );
}
