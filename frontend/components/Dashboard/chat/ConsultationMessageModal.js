'use client';
import { useState, useEffect } from 'react';
import Image from 'next/image';

export default function ConsultationMessageModal({ consultation, currentDoctorId, onClose }) {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [assigned, setAssigned] = useState(!!consultation.doctorId);

  const patient = consultation.patient?.patientProfile || {};

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const res = await fetch(`/api/consultations/${consultation.id}/messages`);
        const data = await res.json();
        setMessages(data.messages || []);
      } catch (error) {
        console.error('Failed to fetch messages:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchMessages();
  }, [consultation.id]);

  const handleSendMessage = async () => {
    if (!newMessage.trim()) return;

    try {
      // Assign doctor if not assigned
      if (!assigned) {
        const res = await fetch('/api/consultation/assign', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            consultationId: consultation.id,
            doctorId: currentDoctorId,
          }),
        });

        if (!res.ok) throw new Error('Failed to assign doctor');
        setAssigned(true);
      }

      // Send message
      const res = await fetch(`/api/messages/send`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          consultationId: consultation.id,
          senderId: currentDoctorId,
          recipientId: consultation.patientId,
          content: newMessage,
        }),
      });

      const data = await res.json();
      setMessages((prev) => [...prev, data.message]);
      setNewMessage('');
    } catch (error) {
      console.error('Failed to send message:', error);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
      <div className="bg-white rounded-lg w-full max-w-xl p-4 relative">
        <button onClick={onClose} className="absolute top-2 right-2 text-gray-500 hover:text-black">✕</button>

        <div className="flex items-center gap-3 mb-4">
          {patient.avatar && (
            <Image
              src={patient.avatar.startsWith('http') ? patient.avatar : `${process.env.NEXT_PUBLIC_BACKEND_URL}/${patient.avatar}`}
              alt="Patient Avatar"
              width={50}
              height={50}
              className="rounded-full object-cover"
            />
          )}
          <div>
            <h3 className="text-lg font-bold">
              {patient.firstName} {patient.lastName}
            </h3>
            <p className="text-sm text-gray-500">{consultation.patient?.email}</p>
          </div>
        </div>

        <div className="h-64 overflow-y-auto border rounded p-2 mb-4">
          {loading ? (
            <p>Loading messages...</p>
          ) : messages.length === 0 ? (
            <p>No messages yet.</p>
          ) : (
            messages.map((msg) => (
              <div key={msg.id} className={`mb-2 ${msg.senderId === currentDoctorId ? 'text-right' : ''}`}>
                <p className="text-sm bg-gray-100 inline-block p-2 rounded">
                  {msg.content}
                </p>
                <p className="text-xs text-gray-400">{new Date(msg.createdAt).toLocaleString()}</p>
              </div>
            ))
          )}
        </div>

        <div className="flex items-center gap-2">
          <input
            type="text"
            className="flex-1 border rounded p-2"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type your reply..."
          />
          <button onClick={handleSendMessage} className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700">
            Send
          </button>
        </div>
      </div>
    </div>
  );
}
