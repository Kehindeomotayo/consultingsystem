'use client';

import LabSummaryCards from '@/components/Dashboard/lab/LabSummaryCards';

import LabProfile from '@/components/Dashboard/lab/LabProfile';

export default function LabDashboard() {

  return (

    <main className="p-4 space-y-6">
      <LabSummaryCards />
      <LabProfile />
    </main>
  );
}
