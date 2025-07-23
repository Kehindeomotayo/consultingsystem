'use client';

import { useState } from 'react';

import ConsultationWindow from '@/components/Dashboard/patient/ConsultationWindow';
import DoctorList from '@/components/Dashboard/patient/DoctorList';
import GeneralConsultationForm from '@/components/Dashboard/patient/GeneralConsultationForm';
import EmergencyGuidanceModal from '@/components/Dashboard/patient/EmergencyGuidanceModal';

export default function BookAppointmentsPage() {
  const [showModal, setShowModal] = useState(true);

  const handleModalConfirm = () => {
    setShowModal(false);
  };

  return (
    <>

      <EmergencyGuidanceModal show={showModal} onConfirm={handleModalConfirm} />

      {!showModal && (
        <main className="p-4 space-y-6">
          <div className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-4 mb-4">
            ⚠️ If this is a life-threatening emergency, contact our <strong>private partners</strong>  or go to A&E immediately.
          </div>

          <GeneralConsultationForm />
          <ConsultationWindow />
          <DoctorList />
        </main>
      )}
    </>
  );
}