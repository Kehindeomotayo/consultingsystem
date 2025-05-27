// components/Dashboard/patient/GeneralConsultationForm.js
'use client';

import { useState } from 'react';
import { useAuthStore } from '@/stores/authStore';

export default function GeneralConsultationForm() {

  const userData = useAuthStore((state) => state.user);

  const user = userData?.profile || null;
  console.log('User Data:', user);
  const [issue, setIssue] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!issue.trim()) return;

    setLoading(true);
    try {
      const res = await fetch('/api/consultations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          patientId: user.userId,
          doctorId: null,
          issue,
          type: 'text'
        })
      });


      if (!res.ok) throw new Error('Submission failed');
      setSubmitted(true);
      setIssue('');
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-4 rounded shadow-md mb-6">
      <h2 className="text-lg font-semibold mb-2">Post a General Consultation</h2>
      {submitted ? (
        <p className="text-green-600">Your consultation has been submitted.</p>
      ) : (
        <>
          <textarea
            rows={4}
            className="w-full p-2 border border-gray-300 rounded mb-2"
            placeholder="Describe your health issue or question..."
            value={issue}
            onChange={(e) => setIssue(e.target.value)}
          />
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? 'Submitting...' : 'Submit'}
          </button>
        </>
      )}
    </div>
  );
}
