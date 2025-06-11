'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import ConsultationMessageModal from '../chat/ConsultationMessageModal';

export default function GeneralConsultationList({ onSelect, currentDoctorId }) {
  const [consultations, setConsultations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedConsultation, setSelectedConsultation] = useState(null);

  useEffect(() => {
    const fetchGeneralConsultations = async () => {
      try {
        const res = await fetch('/api/generalconsultations');
        const data = await res.json();
        console.log('Fetched consultations:', data);
        setConsultations(data.consultations || []);
      } catch (error) {
        console.error('Error fetching consultations:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchGeneralConsultations();
  }, []);

  const handleSelect = (consultation) => {
    setSelectedConsultation(consultation);
    onSelect?.(consultation); // still optional
  };

  // console.log('Selected consultation:', selectedConsultation);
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
            const profile = consultation.patient?.patientProfile || {};
            const latestMessage = consultation.messages?.[0];

            return (
              <li
                key={consultation.id}
                className="py-3 cursor-pointer hover:bg-gray-100 px-2"
                onClick={() => handleSelect(consultation)}
              >
                <div className="flex items-center gap-3">
                  {profile.avatar && (
                    <Image
                      width={40}
                      height={40}
                      src={
                        profile.avatar.startsWith('http')
                          ? profile.avatar
                          : `${process.env.NEXT_PUBLIC_BACKEND_URL?.replace(/\/$/, '') || ''}/${profile.avatar.replace(/^\//, '')}`
                      }
                      alt={`${profile.firstName || 'Patient'}'s avatar`}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                  )}

                  <div className="flex-1">
                    <p className="font-semibold">
                      {profile.firstName || 'Unnamed'} {profile.lastName || ''}
                    </p>
                    <p className="text-sm text-gray-600">{consultation.patient?.email || 'No email'}</p>
                    {latestMessage && (
                      <p className="text-sm mt-1 text-gray-500 italic truncate">
                        &quot;{latestMessage.content}&quot; – {new Date(latestMessage.createdAt).toLocaleString()}
                      </p>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      {/* Modal */}
      {selectedConsultation && currentDoctorId && (
        <ConsultationMessageModal
          consultation={selectedConsultation}
          currentDoctorId={currentDoctorId}
          onClose={() => setSelectedConsultation(null)}
        />
      )}
    </div>
  );
}
