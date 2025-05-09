'use client';

import { useState } from 'react';
import Image from 'next/image';
import { X, User, MessageCircle, FileText, Heart, Thermometer } from 'lucide-react';
import PatientModal from './PatientModal';

const patients = [
  {
    id: 1,
    name: 'Jane Doe',
    image: '/images/patient1.jpg',

  },
  {
    id: 2,
    name: 'John Smith',
    image: '/images/patient2.jpg',

  },
  {
    id: 3,
    name: 'Emily Clark',
    image: '/images/patient3.jpg',

  },
  {
    id: 4,
    name: 'Robert Wayne',
    image: '/images/patient4.jpg',

  },
  {
    id: 5,
    name: 'Jane Doe',
    image: '/images/patient1.jpg',

  },
  {
    id: 6,
    name: 'John Smith',
    image: '/images/patient2.jpg',

  },
  {
    id: 7,
    name: 'Emily Clark',
    image: '/images/patient3.jpg',

  },
  {
    id: 8,
    name: 'Robert Wayne',
    image: '/images/patient4.jpg',

  },
];

export default function PatientList() {
  const [selectedPatient, setSelectedPatient] = useState(null);

  return (
    <div className="space-y-4 p-4">
      <h1 className="text-2xl font-semibold">Patient List</h1>

      {/* Patient Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {patients.map((patient) => (
          <div
            key={patient.id}
            className="bg-white shadow-md rounded-xl p-4 flex flex-col justify-between hover:shadow-lg transition-shadow duration-300"
          >
            <div className="relative w-full h-32 rounded-lg overflow-hidden mb-4">
              <Image src={patient.image} alt={patient.name} fill className="object-cover" />
            </div>
            <div className="flex items-center -mt-12 justify-center">
              <Image src={patient.image} alt={patient.name} width={80} height={80} className="rounded-full border-4 border-white shadow-md" />
            </div>
            <h3 className="text-lg font-bold text-center mt-2">{patient.name}</h3>

            <div className="flex gap-2 mt-4">
              <button
                onClick={() => setSelectedPatient(patient)}
                className="flex-1 bg-indigo-500 text-white py-2 rounded-full text-sm font-semibold hover:bg-indigo-600 transition"
              >
                View Profile
              </button>
              <button
                onClick={() => alert(`Message ${patient.name}`)}
                className="flex-1 bg-green-500 text-white py-2 rounded-full text-sm font-semibold hover:bg-green-600 transition"
              >
                Message
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedPatient && (
        <PatientModal patient={selectedPatient} onClose={() => setSelectedPatient(null)} />
      )}


    </div>
  );
}
