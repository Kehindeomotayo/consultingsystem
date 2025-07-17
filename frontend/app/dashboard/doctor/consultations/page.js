'use client';

import { useState } from 'react';

import DoctorConsultationWindow from '@/components/Dashboard/doctor/ConsultationWindow';
import GeneralConsultationList from '@/components/Dashboard/doctor/GeneralConsultationList';
import PendingCalloutsList from '@/components/Dashboard/doctor/PendingCalloutsList';
import { useAuthStore } from '@/stores/authStore';

export default function DoctorConsultationsPage() {
  const [selectedConsultation, setSelectedConsultation] = useState(null);

  const userData = useAuthStore((state) => state.user);

  const doctorId = userData?.id || null;

  return (
    <main className="p-4 space-y-6">

      <GeneralConsultationList
        onSelect={setSelectedConsultation}
        currentDoctorId={doctorId}
      />
      <PendingCalloutsList />
      <DoctorConsultationWindow />
    </main>
  );
}
