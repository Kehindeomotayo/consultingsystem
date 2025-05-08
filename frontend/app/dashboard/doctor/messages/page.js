'use client';

import { useState } from 'react';
import Navbar from '@/components/Dashboard/doctor/Navbar';
import Sidebar from '@/components/Dashboard/doctor/Sidebar';
import QuickActions from '@/components/Dashboard/doctor/QuickActions';
import Messages from '@/components/Dashboard/doctor/Messages';
import PatientSelection from '@/components/Dashboard/doctor/PatientSelection';

export default function MessagesPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState(null);

  return (
    <div className="flex min-h-screen bg-gray-100 text-black">
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      <div className="flex flex-col flex-1 w-full">
        <Navbar setSidebarOpen={setSidebarOpen} />
        <main className="p-4 space-y-6">
          <QuickActions />
          <PatientSelection 
            selectedPatient={selectedPatient} 
            setSelectedPatient={setSelectedPatient} 
          />
          {selectedPatient ? (
            <Messages selectedPatient={selectedPatient} />
          ) : (
            <div className="bg-white p-4 rounded shadow text-gray-600">
              Please select a patient to view or send messages.
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
