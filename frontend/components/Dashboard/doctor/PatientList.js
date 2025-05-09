'use client';

import { useState } from 'react';
import Image from 'next/image';
import { X, User, MessageCircle, FileText, Heart, Thermometer } from 'lucide-react';

const patients = [
  {
    id: 1,
    name: 'Jane Doe',
    condition: 'Diabetes',
    image: '/images/patient1.jpg',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Impedit minus porro veritatis.',
  },
  {
    id: 2,
    name: 'John Smith',
    condition: 'Hypertension',
    image: '/images/patient2.jpg',
    description: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Officiis explicabo cupiditate.',
  },
  {
    id: 3,
    name: 'Emily Clark',
    condition: 'Allergy',
    image: '/images/patient3.jpg',
    description:
      'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quaerat obcaecati culpa.',
  },
  {
    id: 4,
    name: 'Robert Wayne',
    condition: 'Arthritis',
    image: '/images/patient4.jpg',
    description:
      'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Illum nulla impedit.',
  },
  {
    id: 5,
    name: 'Jane Doe',
    condition: 'Diabetes',
    image: '/images/patient1.jpg',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Impedit minus porro veritatis.',
  },
  {
    id: 6,
    name: 'John Smith',
    condition: 'Hypertension',
    image: '/images/patient2.jpg',
    description:
      'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Officiis explicabo cupiditate.',
  },
  {
    id: 7,
    name: 'Emily Clark',
    condition: 'Allergy',
    image: '/images/patient3.jpg',
    description:
      'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quaerat obcaecati culpa.',
  },
  {
    id: 8,
    name: 'Robert Wayne',
    condition: 'Arthritis',
    image: '/images/patient4.jpg',
    description:
      'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Illum nulla impedit.',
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
            <p className="text-center text-sm text-gray-500">{patient.condition}</p>
            <p className="text-sm mt-2 text-gray-600">{patient.description}</p>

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
        <div
          className="fixed inset-0 bg-white/30 backdrop-blur-sm flex items-center justify-center z-50 px-4"
          onClick={() => setSelectedPatient(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-xl w-full max-w-5xl shadow-2xl relative overflow-y-auto max-h-[90vh] animate-fade-in"
          >
            <button
              onClick={() => setSelectedPatient(null)}
              className="absolute top-4 right-4 text-gray-500 hover:text-black"
            >
              <X size={24} />
            </button>

            {/* Modal Content */}
            <div className="p-6">
              <div className="mb-4">
                <h2 className="text-2xl font-bold text-gray-800">Patient Profile</h2>
                <p className="text-gray-500">View and manage personal health information.</p>
              </div>

              {/* Banner */}
              <div className="bg-gray-100 rounded-lg overflow-hidden mb-6">
                <div className="relative h-48">
                  <img
                    src="/images/patient-banner.jpg"
                    alt="Banner"
                    className="object-cover w-full h-full"
                  />
                  <div className="absolute bottom-4 left-6 text-white drop-shadow">
                    <h3 className="text-xl font-bold">{selectedPatient.name}</h3>
                    <p className="text-sm">Patient ID: #{selectedPatient.id}</p>
                  </div>
                </div>
                <div className="flex justify-end gap-8 px-6 py-4 bg-white">
                  <div className="text-center">
                    <p className="text-gray-500 text-sm">Appointments</p>
                    <p className="text-lg font-semibold">15</p>
                  </div>
                  <div className="text-center">
                    <p className="text-gray-500 text-sm">Reports</p>
                    <p className="text-lg font-semibold">8</p>
                  </div>
                  <div className="text-center">
                    <p className="text-gray-500 text-sm">Tests</p>
                    <p className="text-lg font-semibold">4</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Sidebar Info */}
                <div className="space-y-6">
                  <div className="bg-white rounded-xl shadow p-4">
                    <h4 className="text-lg font-semibold text-gray-800 mb-2">Health Conditions</h4>
                    <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
                      <li>Diabetes Type II</li>
                      <li>Hypertension</li>
                      <li>Allergy - Penicillin</li>
                    </ul>
                  </div>
                  <div className="bg-white rounded-xl shadow p-4">
                    <h4 className="text-lg font-semibold text-gray-800 mb-2">Recent Activities</h4>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li><Thermometer className="inline mr-2" />Visited Dr. Muli - April 10</li>
                      <li><FileText className="inline mr-2" />Test result uploaded - April 2</li>
                      <li><Heart className="inline mr-2" />Prescription renewed - March 28</li>
                    </ul>
                  </div>
                </div>

                {/* Main Info */}
                <div className="lg:col-span-2 bg-white rounded-xl shadow p-6">
                  <h4 className="text-lg font-semibold text-gray-800 mb-4">Personal Information</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-sm text-gray-700">
                    <div className="col-span-full mb-4 flex justify-center">
                      <img
                        src={selectedPatient.image}
                        alt="Avatar"
                        className="w-28 h-28 rounded-full object-cover shadow-md"
                      />
                    </div>
                    <div>
                      <p className="font-medium text-gray-600">Full Name</p>
                      <p>{selectedPatient.name}</p>
                    </div>
                    <div>
                      <p className="font-medium text-gray-600">Mobile</p>
                      <p>+254-712345678</p>
                    </div>
                    <div>
                      <p className="font-medium text-gray-600">Email</p>
                      <p>jane.doe@email.com</p>
                    </div>
                    <div>
                      <p className="font-medium text-gray-600">Location</p>
                      <p>Nairobi</p>
                    </div>
                    <div>
                      <p className="font-medium text-gray-600">Gender</p>
                      <p>Female</p>
                    </div>
                    <div>
                      <p className="font-medium text-gray-600">Date of Birth</p>
                      <p>1990-05-15</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
