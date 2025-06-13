'use client';

import { useState } from 'react';
import Navbar from '@/components/Dashboard/common/Navbar';
import Sidebar from '@/components/Dashboard/common/Sidebar';
import RequireAuth from '@/components/RequireAuth';

// import DoctorQuickActions from '@/components/Dashboard/doctor/QuickActions';
// import PatientSelection from '@/components/Dashboard/doctor/PatientSelection';
import DoctorConsultationWindow from '@/components/Dashboard/doctor/ConsultationWindow';
import ConsultationHistoryList from '@/components/Dashboard/doctor/ConsultationHistoryList';
import ConsultationNotes from '@/components/Dashboard/doctor/ConsultationNotes';
import GeneralConsultationList from '@/components/Dashboard/doctor/GeneralConsultationList';
import { useAuthStore } from '@/stores/authStore';

export default function DoctorConsultationsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState('');
  const [selectedConsultation, setSelectedConsultation] = useState(null);

  const userData = useAuthStore((state) => state.user);

  const doctorId = userData?.id || null;
  // console.log(userData);

  return (
    <RequireAuth requiredRole="doctor">
      <div className="flex min-h-screen bg-gray-50 text-black">
        <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} role="doctor" />
        <div className="flex flex-col flex-1 w-full">
          <Navbar setSidebarOpen={setSidebarOpen} role="doctor" />
          <main className="p-4 space-y-6">
            {/* <DoctorQuickActions /> */}
            {/* <PatientSelection
              selectedPatient={selectedPatient}
              setSelectedPatient={setSelectedPatient}
            /> */}

            <GeneralConsultationList
              onSelect={setSelectedConsultation}
              currentDoctorId={doctorId}
            />

            {/* <ConsultationHistoryList
              selectedPatient={selectedPatient}
              onSelectConsultation={setSelectedConsultation}
            /> */}

            {/* {selectedConsultation && (
              <ConsultationNotes consultation={selectedConsultation} />
            )} */}

            {/* <DoctorConsultationWindow selectedPatient={selectedPatient} /> */}
          </main>
        </div>
      </div>
    </RequireAuth>
  );
}
