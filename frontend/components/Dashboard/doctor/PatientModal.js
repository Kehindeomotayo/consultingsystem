'use client';

import { X, Thermometer, FileText, Heart } from 'lucide-react';
import Image from 'next/image';

export default function PatientModal({ patient, onClose }) {
  if (!patient) return null;

  const fullName = `${patient.firstName} ${patient.middleName || ''} ${patient.lastName}`.trim();
  const avatarUrl = patient?.avatar
    ? `${process.env.NEXT_PUBLIC_BACKEND_URL}${patient.avatar}`
    : '/images/patient1.jpg';

  return (
    <div
      className="fixed inset-0 bg-white/30 backdrop-blur-sm flex items-center justify-center z-50 px-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-xl w-full max-w-5xl shadow-2xl relative overflow-y-auto max-h-[90vh] animate-fade-in"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-black"
        >
          <X size={24} />
        </button>

        <div className="p-6">
          <div className="mb-4">
            <h2 className="text-2xl font-bold text-gray-800">Patient Profile</h2>
            <p className="text-gray-500">View and manage personal health information.</p>
          </div>

          {/* Banner */}
          <div className="bg-gray-100 rounded-lg overflow-hidden mb-6">
            <div className="relative h-48">
              <Image
                src="/images/patient-banner.jpg"
                alt="Banner"
                width={1200}
                height={192}
                className="object-cover w-full h-full"
              />
              <div className="absolute bottom-4 left-6 text-white drop-shadow">
                <h3 className="text-xl font-bold">{fullName}</h3>
                <p className="text-sm">Patient ID: #{patient.id}</p>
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
                  {patient.medicalHistory ? (
                    patient.medicalHistory.split(',').map((item, index) => (
                      <li key={index}>{item.trim()}</li>
                    ))
                  ) : (
                    <li>No medical history provided</li>
                  )}
                  {patient.allergies && (
                    <li className="text-red-600">Allergies: {patient.allergies}</li>
                  )}
                </ul>
              </div>
              {/* <div className="bg-white rounded-xl shadow p-4">
                <h4 className="text-lg font-semibold text-gray-800 mb-2">Recent Activities</h4>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li><Thermometer className="inline mr-2" />Visited Dr. Muli - April 10</li>
                  <li><FileText className="inline mr-2" />Test result uploaded - April 2</li>
                  <li><Heart className="inline mr-2" />Prescription renewed - March 28</li>
                </ul>
              </div> */}
            </div>

            {/* Main Info */}
            <div className="lg:col-span-2 bg-white rounded-xl shadow p-6">
              <h4 className="text-lg font-semibold text-gray-800 mb-4">Personal Information</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-sm text-gray-700">
                <div className="col-span-full mb-4 flex justify-center">
                  <Image
                    src={avatarUrl}
                    alt="Avatar"
                    width={112}
                    height={112}
                    className="w-28 h-28 rounded-full object-cover shadow-md"
                  />
                </div>
                <div>
                  <p className="font-medium text-gray-600">Full Name</p>
                  <p>{fullName}</p>
                </div>
                <div>
                  <p className="font-medium text-gray-600">Mobile</p>
                  <p>{patient.phone}</p>
                </div>
                <div>
                  <p className="font-medium text-gray-600">Email</p>
                  <p>{patient.email}</p>
                </div>
                <div>
                  <p className="font-medium text-gray-600">Location</p>
                  <p>{patient.address}</p>
                </div>
                <div>
                  <p className="font-medium text-gray-600">Gender</p>
                  <p>{patient.gender}</p>
                </div>
                <div>
                  <p className="font-medium text-gray-600">Date of Birth</p>
                  <p>{new Date(patient.dateOfBirth).toLocaleDateString()}</p>
                </div>
                <div>
                  <p className="font-medium text-gray-600">Blood Type</p>
                  <p>{patient.bloodType || 'N/A'}</p>
                </div>
                <div>
                  <p className="font-medium text-gray-600">Height (cm)</p>
                  <p>{patient.height}</p>
                </div>
                <div>
                  <p className="font-medium text-gray-600">Weight (kg)</p>
                  <p>{patient.weight}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
