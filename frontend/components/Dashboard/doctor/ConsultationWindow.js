'use client';

import { useEffect, useState } from 'react';
import { Eye, Pencil, Settings, Video } from 'lucide-react';
import clsx from 'clsx';
import { useRouter } from 'next/navigation';
import { useSocket } from '@/context/SocketContext';
import { useAuthStore } from '@/stores/authStore';
import PrescriptionModal from './PrescriptionForm';
import LabTestModal from './LabTestModal';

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
  const [notesModal, setNotesModal] = useState(null);
  const [moreActionsModal, setMoreActionsModal] = useState(null);
  const [noteContent, setNoteContent] = useState('');
  const [activeTab, setActiveTab] = useState('prescribe');

  const { socket } = useSocket();
  const user = useAuthStore((state) => state.user);
  const router = useRouter();

  useEffect(() => {
    const fetchConsultations = async () => {
      try {
        const res = await fetch('/api/doctorscheduled', {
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

  const startVideoCall = (consultation) => {
    const roomId = consultation.id;
    const patientId = consultation.patient?.id;
    const doctorName = `Dr. ${user?.profile?.firstName} ${user?.profile?.lastName}`;

    if (!socket) {
      console.warn('Socket not initialized yet. Please wait and try again.');
      alert('Socket is still connecting. Please reload try again in a moment.');
      return;
    }

    socket.emit('create-room', { roomId, to: patientId });
    socket.emit('join-room', roomId);
    router.push(`/video-call?roomId=${roomId}&participantName=${encodeURIComponent(doctorName)}`);
  };


  const openNotesModal = async (consultation) => {
    setNoteContent(consultation.notes || '');
    setNotesModal(consultation);
  };

  const saveNotes = async () => {
    try {
      const res = await fetch(`/api/updatepatientnotes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: notesModal.id,
          notes: noteContent,
        }),
      });

      if (!res.ok) throw new Error('Failed to update notes');
      setConsultations(prev =>
        prev.map(c =>
          c.id === notesModal.id ? { ...c, notes: noteContent } : c
        )
      );
      setNotesModal(null);
    } catch (err) {
      console.error('Error saving notes:', err);
    }
  };

  const getConsultationStatusLabel = (scheduledAt) => {
    const isPast = new Date(scheduledAt) < new Date();
    return (
      <span
        className={clsx(
          'text-xs font-semibold inline-block px-2 py-1 rounded mt-2',
          {
            'bg-green-100 text-green-800': !isPast,
            'bg-red-100 text-red-800': isPast,
          }
        )}
      >
        {isPast ? 'Past Due' : 'Upcoming'}
      </span>
    );
  };

  return (
    <div className="bg-white p-4 rounded shadow-md">
      <h2 className="text-xl font-semibold mb-4">Your Consultations</h2>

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

                    {getConsultationStatusLabel(consultation.scheduledAt)}

                    <div className="flex gap-2 mt-2">
                      <button
                        onClick={() => setSelectedConsultation(consultation)}
                        className="p-2 bg-indigo-100 rounded-full hover:bg-indigo-200"
                        title="View Details"
                      >
                        <Eye className="w-5 h-5 text-indigo-600" />
                      </button>

                      <button
                        onClick={() => openNotesModal(consultation)}
                        className="p-2 bg-green-100 rounded-full hover:bg-green-200"
                        title="Add Notes"
                      >
                        <Pencil className="w-5 h-5 text-green-600" />
                      </button>

                      <button
                        onClick={() => {
                          setMoreActionsModal(consultation);
                          setActiveTab('prescribe');
                        }}
                        className="p-2 bg-purple-100 rounded-full hover:bg-purple-200"
                        title="More Actions"
                      >
                        <Settings className="w-5 h-5 text-purple-600" />
                      </button>

                      <button
                        onClick={() => startVideoCall(consultation)}
                        className="p-2 bg-blue-100 rounded-full hover:bg-blue-200"
                        title="Start Video Call"
                      >
                        <Video className="w-5 h-5 text-blue-600" />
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
            <h3 className="text-lg font-semibold mb-4">Consultation Details</h3>
            <div className="space-y-2 text-sm text-gray-700">
              <p><strong>Patient:</strong> {selectedConsultation.patient?.patientProfile?.firstName} {selectedConsultation.patient?.patientProfile?.lastName}</p>
              <p><strong>Email:</strong> {selectedConsultation.patient?.email}</p>
              <p><strong>Gender:</strong> {selectedConsultation.patient?.patientProfile?.gender}</p>
              <p><strong>Age:</strong> {calculateAge(selectedConsultation.patient?.patientProfile?.dateOfBirth)}</p>
              <p><strong>Scheduled Date:</strong> {new Date(selectedConsultation.scheduledAt).toLocaleString()}</p>
              <p><strong>Status:</strong> {selectedConsultation.status}</p>
              <p><strong>Type:</strong> {selectedConsultation.type}</p>
              {selectedConsultation.notes && (
                <p><strong>Notes:</strong> {selectedConsultation.notes}</p>
              )}
            </div>
          </div>
        </div>
      )}

      {notesModal && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 px-4">
          <div className="bg-white p-6 rounded shadow-lg max-w-md w-full relative">
            <button
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-700 text-2xl"
              onClick={() => setNotesModal(null)}
            >
              &times;
            </button>
            <h3 className="text-lg font-semibold mb-4">Add Notes</h3>
            <textarea
              value={noteContent}
              onChange={(e) => setNoteContent(e.target.value)}
              rows={6}
              className="w-full border p-2 rounded text-sm"
              placeholder="Write your notes here..."
            />
            <div className="mt-4 flex justify-end">
              <button
                onClick={saveNotes}
                className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
              >
                Save Notes
              </button>
            </div>
          </div>
        </div>
      )}

      {moreActionsModal && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 px-4">
          <div className="bg-white p-6 rounded shadow-lg max-w-md w-full relative">
            <button
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-700 text-2xl"
              onClick={() => setMoreActionsModal(null)}
            >
              &times;
            </button>
            <h3 className="text-lg font-semibold mb-4">More Actions</h3>
            <div className="flex border-b mb-4">
              <button
                onClick={() => setActiveTab('prescribe')}
                className={clsx("px-4 py-2", {
                  "border-b-2 border-purple-600 font-semibold": activeTab === 'prescribe',
                  "text-gray-500": activeTab !== 'prescribe',
                })}
              >
                Prescribe
              </button>
              <button
                onClick={() => setActiveTab('lab')}
                className={clsx("px-4 py-2", {
                  "border-b-2 border-purple-600 font-semibold": activeTab === 'lab',
                  "text-gray-500": activeTab !== 'lab',
                })}
              >
                Suggest Lab Test
              </button>
            </div>
            <div className="text-sm text-gray-700">
              {activeTab === 'lab' ? (
                <LabTestModal
                  patientId={moreActionsModal.patient?.id}
                  patientName={`${moreActionsModal.patient?.patientProfile?.firstName} ${moreActionsModal.patient?.patientProfile?.lastName}`}
                >
                  <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">
                    Suggest Lab Test
                  </button>
                </LabTestModal>

              ) : (

                <PrescriptionModal
                  patientId={moreActionsModal.patient?.id}
                  patientName={`${moreActionsModal.patient?.patientProfile?.firstName} ${moreActionsModal.patient?.patientProfile?.lastName}`}
                >
                  <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">
                    Create New Prescription
                  </button>
                </PrescriptionModal>

              )}


            </div>
          </div>
        </div>
      )}
    </div>
  );
}
