'use client';
import { useEffect, useState } from 'react';

export default function GeneralConsultationList({ onSelect }) {
  const [consultations, setConsultations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGeneralConsultations = async () => {
      try {
        const res = await fetch('/api/consultations');
        const data = await res.json();
        console.log(data);
        setConsultations(data);
        console.log('Fetched consultations:', data);
      } catch (error) {
        console.error('Error:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchGeneralConsultations();
  }, []);

  return (
    <div className="bg-white p-4 rounded shadow-md">
      <h3 className="text-lg font-semibold mb-2">General Consultations</h3>
      {loading ? (
        <p>Loading...</p>
      ) : consultations.length === 0 ? (
        <p>No consultations found.</p>
      ) : (
        <ul className="divide-y">
          {consultations.map((consultation) => {
            const patient = consultation.patient || consultation.patientProfile;
            const latestMessage = consultation.messages?.[0];

            return (
              <li
                key={consultation.id}
                className="py-3 cursor-pointer hover:bg-gray-100 px-2"
                onClick={() => onSelect(consultation)}
              >
                <div className="flex items-center gap-3">
                  {patient?.avatar && (
                    <img
                      src={patient.avatar}
                      alt={`${patient.firstName}'s avatar`}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                  )}
                  <div className="flex-1">
                    <p className="font-semibold">
                      {patient?.firstName} {patient?.lastName}
                    </p>
                    <p className="text-sm text-gray-600">{patient?.email}</p>
                    {latestMessage && (
                      <p className="text-sm mt-1 text-gray-500 italic truncate">
                        "{latestMessage.content}" – {new Date(latestMessage.createdAt).toLocaleString()}
                      </p>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
