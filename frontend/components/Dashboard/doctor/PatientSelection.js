'use client';

import { useState, useEffect } from 'react';

export default function PatientSelection({ selectedPatient, setSelectedPatient }) {
  const [patientList, setPatientList] = useState([]);

  useEffect(() => {
    const dummyPatients = [
      { id: 'p1', name: 'John Doe', age: 29 },
      { id: 'p2', name: 'Jane Smith', age: 41 },
      { id: 'p3', name: 'Ali Njoroge', age: 36 },
      { id: 'p4', name: 'Grace Otieno', age: 52 },
    ];
    setPatientList(dummyPatients);
  }, []);

  const handleSelectionChange = (e) => {
    const selectedId = e.target.value;
    const patient = patientList.find(p => p.id === selectedId);
    setSelectedPatient(patient);
  };

  return (
    <div className="bg-white p-4 rounded shadow-md">
      <h2 className="text-lg font-semibold mb-4">Select a Patient</h2>

      {patientList.length === 0 ? (
        <p className="text-gray-600">No patients assigned or available for consultation.</p>
      ) : (
        <select
          onChange={handleSelectionChange}
          value={selectedPatient?.id || ''}
          className="w-full p-2 border rounded text-gray-800"
        >
          <option value="" disabled>Select a patient</option>
          {patientList.map((patient) => (
            <option key={patient.id} value={patient.id}>
              {patient.name} — {patient.age} yrs
            </option>
          ))}
        </select>
      )}
    </div>
  );
}
