'use client';

import { useState } from 'react';
import Navbar from '@/components/Dashboard/common/Navbar';
import Sidebar from '@/components/Dashboard/common/Sidebar';
import ConsultationWindow from '@/components/Dashboard/patient/ConsultationWindow';
import DoctorList from '@/components/Dashboard/patient/DoctorList';
import GeneralConsultationForm from '@/components/Dashboard/patient/GeneralConsultationForm';
import EmergencyGuidanceModal from '@/components/Dashboard/patient/EmergencyGuidanceModal';
import RequireAuth from '@/components/RequireAuth';

export default function BookAppointmentsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState('');
  const [showModal, setShowModal] = useState(true);

  const handleModalConfirm = () => {
    setShowModal(false);
  };

  return (
    <RequireAuth requiredRole="patient">
      <div className="flex min-h-screen bg-gray-100 text-black">
        <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} role="patient" />
        <div className="flex flex-col flex-1 w-full">
          <Navbar setSidebarOpen={setSidebarOpen} role="patient" />

          <EmergencyGuidanceModal show={showModal} onConfirm={handleModalConfirm} />

          {!showModal && (
            <main className="p-4 space-y-6">
              <div className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-4 mb-4">
                ⚠️ If this is a life-threatening emergency, call 999 or go to A&E immediately.
              </div>

              <GeneralConsultationForm />
              <DoctorList />
              <ConsultationWindow selectedDoctor={selectedDoctor} />
            </main>
          )}
        </div>
      </div>
    </RequireAuth>
  );
}