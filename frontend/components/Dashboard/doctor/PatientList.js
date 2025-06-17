'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Eye, MessageCircle, UserX } from 'lucide-react';
import PatientModal from './PatientModal';
import MessagesModal from '../chat/MessagesModal';
import { useAuthStore } from '@/stores/authStore';
import PrescriptionModal from './PrescriptionForm';
import { Button } from '@/components/ui/button';

export default function PatientList() {
  const user = useAuthStore((state) => state.user || null);
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [messagingPatient, setMessagingPatient] = useState(null);
  const patientId = "123";

  useEffect(() => {
    const fetchPatients = async () => {
      if (!user?.id) return;

      try {
        const res = await fetch(`/api/patients?doctorId=${user.id}`);
        if (!res.ok) throw new Error('Failed to fetch patients');
        const data = await res.json();
        setPatients(data);
      } catch (error) {
        console.error('Error fetching patients:', error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPatients();
  }, [user]);

  if (loading) {
    return <p className="p-4">Loading patients...</p>;
  }

  return (
    <div className="space-y-4 p-4">
      <h1 className="text-2xl font-semibold">Patient List</h1>

      <PrescriptionModal patientId={patientId}>
        <Button variant="primary" className="bg-blue cursor-pointer">Create New Prescription</Button>
      </PrescriptionModal>

      {patients.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center text-gray-600 bg-gray-50 rounded-xl shadow-inner">
          <UserX className="w-16 h-16 text-gray-400 mb-4" />
          <h2 className="text-xl font-semibold mb-2">No Patients Assigned</h2>
          <p className="text-sm max-w-md">
            You currently don’t have any patients assigned to you. Once patients are assigned, they’ll appear here.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {patients.map((patient) => (
            <div
              key={patient.id}
              className="bg-white shadow-md rounded-xl p-4 flex flex-col justify-between hover:shadow-lg transition-shadow duration-300"
            >
              <div className="relative w-full h-32 rounded-lg overflow-hidden mb-4 bg-indigo-200"></div>

              <div className="flex items-center -mt-12 justify-center">
                <Image
                  src={
                    patient?.avatar
                      ? `${process.env.NEXT_PUBLIC_BACKEND_URL}${patient.avatar}`
                      : '/images/patient1.jpg'
                  }
                  alt={`${patient.firstName} ${patient.lastName}`}
                  width={80}
                  height={80}
                  className="rounded-full border-4 border-white shadow-md z-50 object-cover"
                />
              </div>

              <h3 className="text-lg font-bold text-center mt-2">
                {patient.firstName} {patient.middleName} {patient.lastName}
              </h3>
              <p className="text-center text-sm text-gray-500">{patient.email}</p>

              <div className="mt-2 text-sm text-gray-700 space-y-1">
                <p><strong>Gender:</strong> {patient.gender}</p>
                <p><strong>Phone:</strong> {patient.phone}</p>
                <p><strong>Address:</strong> {patient.address}</p>
                <p><strong>Blood Type:</strong> {patient.bloodType}</p>
                <p><strong>Allergies:</strong> {patient.allergies || 'None'}</p>
                <p><strong>Medical History:</strong> {patient.medicalHistory || 'None'}</p>
              </div>

              <div className="flex justify-around mt-4">
                <button
                  onClick={() => setSelectedPatient(patient)}
                  className="p-2 bg-indigo-100 hover:bg-indigo-200 rounded-full transition"
                  aria-label="View Profile"
                  title="View Profile"
                >
                  <Eye className="w-5 h-5 text-indigo-600" />
                </button>

                <button
                  onClick={() => setMessagingPatient(patient)}
                  className="p-2 bg-green-100 hover:bg-green-200 rounded-full transition"
                  aria-label="Message Patient"
                  title="Message Patient"
                >
                  <MessageCircle className="w-5 h-5 text-green-600" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modals */}
      {selectedPatient && (
        <PatientModal patient={selectedPatient} onClose={() => setSelectedPatient(null)} />
      )}
      {messagingPatient && (
        <MessagesModal recipient={messagingPatient} onClose={() => setMessagingPatient(null)} />
      )}
    </div>
  );
}
