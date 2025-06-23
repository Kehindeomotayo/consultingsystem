'use client';

import { useEffect, useState } from 'react';
import { Eye, NotebookPen, Video } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function ConsultationWindow() {
  const [consultations, setConsultations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedConsultation, setSelectedConsultation] = useState(null);
  const [viewingNotes, setViewingNotes] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const fetchConsultations = async () => {
      try {
        const res = await fetch('/api/appointmentbooking/patient/scheduled', {
          method: 'GET',
          credentials: 'include',
        });

        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Failed to fetch consultations');
        setConsultations(Array.isArray(data) ? data : data.consultations || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchConsultations();
  }, []);

  const getConsultationTiming = (scheduledAt) => {
    const now = new Date();
    const scheduledTime = new Date(scheduledAt);
    return scheduledTime > now ? 'Upcoming' : 'Past Due';
  };

  const handleStartCall = (consultation) => {
    const roomId = consultation.id;
    const doctorName = `${consultation?.doctor?.doctorProfile?.firstName} ${consultation?.doctor?.doctorProfile?.lastName}`;
    router.push(`/video-call?roomId=${roomId}&participantName=${encodeURIComponent(doctorName)}`);
  };


  return (
    <div className="bg-white p-4 rounded shadow-md">
      <h2 className="text-xl font-semibold mb-4">Scheduled Consultations</h2>

      {loading ? (
        <p className="text-sm text-gray-500">Loading consultations...</p>
      ) : error ? (
        <p className="text-sm text-red-500">{error}</p>
      ) : consultations.length === 0 ? (
        <p className="text-sm text-gray-500">No scheduled consultations found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {consultations.map((consultation) => {
            const timing = getConsultationTiming(consultation.scheduledAt);
            const isPastDue = timing === 'Past Due';
            const timingColor = isPastDue
              ? 'bg-red-100 text-red-700'
              : 'bg-green-100 text-green-700';

            return (
              <div
                key={consultation.id}
                className="border border-gray-200 p-4 rounded bg-white shadow-sm hover:shadow-md transition"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-semibold text-gray-800">
                      Dr. {consultation?.doctor?.doctorProfile?.firstName}{' '}
                      {consultation?.doctor?.doctorProfile?.lastName}
                    </h4>
                    <p className="text-sm text-gray-600">
                      {new Date(consultation.scheduledAt).toLocaleString()}
                    </p>
                    <p className="text-sm text-gray-500 mt-1">
                      Status: {consultation.status}
                    </p>
                    <span
                      className={`inline-block text-xs px-2 py-1 mt-1 rounded-full font-medium ${timingColor}`}
                    >
                      {timing}
                    </span>

                    <div className="flex gap-2 mt-3">
                      <button
                        onClick={() => setSelectedConsultation(consultation)}
                        className="p-2 bg-blue-100 rounded-full hover:bg-blue-200"
                        title="View Details"
                      >
                        <Eye className="w-5 h-5 text-blue-600" />
                      </button>

                      <button
                        onClick={() => setViewingNotes(consultation)}
                        className="p-2 bg-green-100 rounded-full hover:bg-green-200"
                        title="View Notes"
                      >
                        <NotebookPen className="w-5 h-5 text-green-600" />
                      </button>

                      <button
                        onClick={() => handleStartCall(consultation)}
                        className={`p-2 rounded-full transition ${isPastDue
                          ? 'bg-red-100 hover:bg-red-200'
                          : 'bg-gray-100 cursor-not-allowed opacity-50'
                          }`}
                        title={isPastDue ? 'Start Video Call' : 'Available after scheduled time'}
                        disabled={!isPastDue}
                      >
                        <Video className="w-5 h-5 text-red-600" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modals */}
      {selectedConsultation && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 px-4">
          <div className="bg-white p-6 rounded shadow-lg max-w-md w-full relative">
            <button
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-700 text-2xl"
              onClick={() => setSelectedConsultation(null)}
            >
              &times;
            </button>
            <h3 className="text-lg font-semibold mb-2">Consultation Details</h3>
            <div className="space-y-1 text-sm text-gray-700">
              <p>
                <strong>Doctor:</strong>{' '}
                {selectedConsultation.doctor?.doctorProfile?.firstName}{' '}
                {selectedConsultation.doctor?.doctorProfile?.lastName}
              </p>
              <p>
                <strong>Email:</strong> {selectedConsultation.doctor?.email}
              </p>
              <p>
                <strong>Date:</strong>{' '}
                {new Date(selectedConsultation.scheduledAt).toLocaleString()}
              </p>
              <p>
                <strong>Status:</strong> {selectedConsultation.status}
              </p>
              <p>
                <strong>Type:</strong> {selectedConsultation.type}
              </p>
            </div>
          </div>
        </div>
      )}

      {viewingNotes && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 px-4">
          <div className="bg-white p-6 rounded shadow-lg max-w-md w-full relative">
            <button
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-700 text-2xl"
              onClick={() => setViewingNotes(null)}
            >
              &times;
            </button>
            <h3 className="text-lg font-semibold mb-2">Doctor&apos;s Notes</h3>
            <div className="text-sm text-gray-700 whitespace-pre-wrap">
              {viewingNotes.notes
                ? viewingNotes.notes
                : "No notes available for this consultation."}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}