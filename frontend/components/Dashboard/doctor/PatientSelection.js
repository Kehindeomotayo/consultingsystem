'use client';

import { useState, useEffect } from 'react';

export default function PatientSelection({ selectedPatient, setSelectedPatient }) {
  const [patientList, setPatientList] = useState([]);

  // Dummy patients for testing
  useEffect(() => {
    const dummyPatients = [
      { id: 'p1', name: 'John Doe', age: 29 },
      { id: 'p2', name: 'Jane Smith', age: 41 },
      { id: 'p3', name: 'Ali Njoroge', age: 36 },
      { id: 'p4', name: 'Grace Otieno', age: 52 },
    ];
    setPatientList(dummyPatients);
  }, []);

  return (
    <div className="bg-white p-4 rounded shadow-md">
      <h2 className="text-lg font-semibold mb-4">Select a Patient</h2>

      {patientList.length === 0 ? (
        <p className="text-gray-600">No patients assigned or available for consultation.</p>
      ) : (
        <div className="space-y-2">
          {patientList.map((patient) => (
            <button
              key={patient.id}
              onClick={() => setSelectedPatient(patient)}
              className={`w-full text-left px-4 py-2 rounded border ${
                selectedPatient?.id === patient.id
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
              }`}
            >
              {patient.name} — {patient.age} yrs
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
