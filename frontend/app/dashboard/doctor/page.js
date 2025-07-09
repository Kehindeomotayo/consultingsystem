'use client';

import SummaryCards from '@/components/Dashboard/doctor/DoctorSummaryCards';
import DoctorProfile from '@/components/Dashboard/doctor/DoctorProfile';

export default function DoctorDashboard() {

  return (

    <main className="p-4 space-y-6">
      <SummaryCards />
      <DoctorProfile />
    </main>

  );
}
