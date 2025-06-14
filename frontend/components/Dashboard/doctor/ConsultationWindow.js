'use client';

import { useEffect, useState } from 'react';
import { Eye } from 'lucide-react';

function calculateAge(dateString) {
  const birthDate = new Date(dateString);
  const ageDiff = Date.now() - birthDate.getTime();
  const ageDate = new Date(ageDiff);
  return Math.abs(ageDate.getUTCFullYear() - 1970);
}

export default function DoctorConsultationWindow() {
  const [consultations, setConsultations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedConsultation, setSelectedConsultation] = useState(null);

  useEffect(() => {
    const fetchConsultations = async () => {
      try {
        const res = await fetch('/api/doctorscheduled', {
          method: 'GET',
          credentials: 'include',
        });

        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Failed to fetch consultations');

        const parsed = Array.isArray(data) ? data : data.consultations || [];
        setConsultations(parsed);
      } catch (err) {
        console.error('Fetch error:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchConsultations();
  }, []);

  return (
    <div className="bg-white p-4 rounded shadow-md">
      <h2 className="text-xl font-semibold mb-4">Your Upcoming Consultations</h2>

      {loading ? (
        <p className="text-sm text-gray-500">Loading consultations...</p>
      ) : error ? (
        <p className="text-sm text-red-500">{error}</p>
      ) : consultations.length === 0 ? (
        <p className="text-sm text-gray-500">No consultations scheduled.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {consultations.map((consultation, index) => {
            const patient = consultation.patient?.patientProfile;
            return (
              <div
                key={consultation.id || index}
                className="border border-gray-200 p-4 rounded bg-white shadow-sm hover:shadow-md transition"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-semibold text-gray-800">
                      {patient?.firstName} {patient?.lastName}
                    </h4>
                    <p className="text-sm text-gray-600">
                      {new Date(consultation.scheduledAt).toLocaleString()}
                    </p>
                    <p className="text-sm text-gray-500 mt-1">{consultation.notes}</p>
                    <button
                      onClick={() => setSelectedConsultation(consultation)}
                      className="text-gray-500 hover:text-blue-600 transition"
                      title="View Details"
                    >
                      <Eye className="w-5 h-5" />
                    </button>
                  </div>

                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modal */}
      {selectedConsultation && (
        <div className="fixed inset-0 bg-white/30 backdrop-blur-sm flex items-center justify-center z-50 px-4">
          <div className="bg-white p-6 rounded shadow-lg max-w-md w-full relative">
            <button
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-700 text-2xl"
              onClick={() => setSelectedConsultation(null)}
            >
              &times;
            </button>
            <h3 className="text-lg font-semibold mb-4">Consultation Details</h3>
            <div className="space-y-2 text-sm text-gray-700">
              <p>
                <strong>Patient:</strong>{' '}
                {selectedConsultation.patient?.patientProfile?.firstName}{' '}
                {selectedConsultation.patient?.patientProfile?.lastName}
              </p>
              <p>
                <strong>Email:</strong> {selectedConsultation.patient?.email}
              </p>
              <p>
                <strong>Gender:</strong>{' '}
                {selectedConsultation.patient?.patientProfile?.gender}
              </p>
              <p>
                <strong>Age:</strong>{' '}
                {calculateAge(selectedConsultation.patient?.patientProfile?.dateOfBirth)}
              </p>
              <p>
                <strong>Scheduled Date:</strong>{' '}
                {new Date(selectedConsultation.scheduledAt).toLocaleString()}
              </p>
              <p>
                <strong>Status:</strong> {selectedConsultation.status}
              </p>
              <p>
                <strong>Type:</strong> {selectedConsultation.type}
              </p>
              {selectedConsultation.notes && (
                <p>
                  <strong>Notes:</strong> {selectedConsultation.notes}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
