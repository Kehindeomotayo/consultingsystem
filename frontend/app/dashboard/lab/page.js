'use client';

import { useAuthStore } from '@/stores/authStore';
import LabSummaryCards from '@/components/Dashboard/lab/LabSummaryCards';
import LabProfile from '@/components/Dashboard/lab/LabProfile';

export default function LabDashboard() {
  const user = useAuthStore((state) => state.user);

  return (
    <main className="p-4 space-y-6">
      {!user?.labProfile?.isVerified && (
        <div className="bg-yellow-100 text-yellow-800 border border-yellow-300 p-4 rounded text-center">
          <p className="text-sm font-medium">
            Your profile is not yet verified. Please update your lab profile with the required information to be verified and access all features.
          </p>
        </div>
      )}
      <LabSummaryCards />
      <LabProfile />
    </main>
  );
}
