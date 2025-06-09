'use client';

import { useState, useEffect } from 'react';
import Navbar from '@/components/Dashboard/patient/Navbar';
import Sidebar from '@/components/Dashboard/patient/Sidebar';
import ConsultationWindow from '@/components/Dashboard/patient/ConsultationWindow';
import DoctorList from '@/components/Dashboard/patient/DoctorList';
import GeneralConsultationForm from '@/components/Dashboard/patient/GeneralConsultationForm';

export default function BookAppointmentsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState('');
  const [showModal, setShowModal] = useState(true);
  const [confirmed, setConfirmed] = useState(false);

  const handleConfirm = () => {
    setConfirmed(true);
    setShowModal(false);
  };

  return (
    <div className="flex min-h-screen bg-gray-100 text-black">
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      <div className="flex flex-col flex-1 w-full">
        <Navbar setSidebarOpen={setSidebarOpen} />

        {showModal && (
          <div className="fixed inset-0 bg-white/30 backdrop-blur-sm flex items-center justify-center z-50 px-4">
            <div className="bg-white max-w-3xl p-6 rounded-lg shadow-lg overflow-y-auto max-h-[90vh]">
              <h2 className="text-xl font-semibold text-red-600 mb-4">⚠️ When Not to Use This Service</h2>
              <p className="mb-2">
                You should <strong>not use this service</strong> and should call <strong>999</strong> or attend Accident & Emergency (A&E) if you (or the person you are submitting a request for) has a life-threatening emergency, such as:
              </p>

              <ul className="list-disc pl-6 space-y-1 mb-4 text-sm">
                <li>Signs of a heart attack – Chest pain, pressure, heaviness, or tightness.</li>
                <li>Signs of a stroke – Face drooping, arm weakness, or speech difficulty.</li>
                <li>Seizure (fit) – Uncontrolled shaking or unconsciousness.</li>
                <li>Choking – On liquids or solids currently.</li>
                <li>Suicide attempt – Taking something harmful or self-harming.</li>
                <li>Severe difficulty breathing – Gasping, grunting, or ribcage sucking in.</li>
                <li>Unable to stay awake – Eyes closing involuntarily.</li>
                <li>Blue, grey, pale, or blotchy skin, tongue, or lips.</li>
                <li>Limp and floppy – Head falls in any direction.</li>
                <li>Heavy bleeding – Continuous or pooling.</li>
                <li>Severe injuries – From major accidents or assault.</li>
                <li>Sudden, rapid swelling – Of lips, throat, or tongue.</li>
                <li>Sudden confusion – Agitation, disorientation, or inability to recall name/age.</li>
              </ul>

              <div className="mt-4">
                <label className="flex items-center space-x-2">
                  <input type="checkbox" className="form-checkbox" onChange={(e) => setConfirmed(e.target.checked)} />
                  <span>I confirm that none of the above emergency symptoms apply to me.</span>
                </label>
              </div>

              <button
                onClick={handleConfirm}
                disabled={!confirmed}
                className={`mt-4 px-6 py-2 rounded text-white ${confirmed ? 'bg-green-600 hover:bg-green-700' : 'bg-gray-400 cursor-not-allowed'}`}
              >
                Proceed with Consultation
              </button>
            </div>
          </div>
        )}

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
  );
}
