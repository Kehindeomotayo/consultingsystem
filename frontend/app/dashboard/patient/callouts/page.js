'use client';

import { useState, useEffect } from 'react';
import { Home } from 'lucide-react';

export default function CalloutRequestPage() {
  const [showModal, setShowModal] = useState(false);
  const [callOutMessage, setCallOutMessage] = useState('');
  const [callOutTimeOption, setcallOutTimeOption] = useState('');
  const [callouts, setCallouts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch callouts
  useEffect(() => {
    const fetchCallouts = async () => {
      try {
        const res = await fetch('/api/callouts/standalone', {
          method: 'GET',
          credentials: 'include',
        });
        const data = await res.json();
        setCallouts(Array.isArray(data.callouts) ? data.callouts : []);
      } catch (err) {
        console.error('Failed to fetch callouts:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchCallouts();
  }, []);

  const handleSendCallout = async () => {
    if (!callOutMessage.trim() && !callOutTimeOption) {
      alert('Please provide a message or select a response time.');
      return;
    }

    try {
      const res = await fetch(`/api/callouts/standalone`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          message: callOutMessage,
          callOutTimeOption: callOutTimeOption,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to request callout');

      alert('Callout request sent successfully');
      setShowModal(false);
      setCallOutMessage('');
      setcallOutTimeOption('');

      setCallouts((prev) => [data, ...prev]); // Prepend new callout
    } catch (err) {
      alert(err.message || 'Something went wrong.');
    }
  };

  return (
    <main className="p-4">
      <div className="bg-white p-6 rounded shadow-md max-w-xl mx-auto mb-6">
        <h2 className="text-xl font-semibold mb-4">Request a Doctor Callout</h2>
        <p className="text-sm text-gray-600 mb-6">
          Need a doctor to come to your location? You can request a callout below.
        </p>

        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700"
        >
          <Home className="w-5 h-5" />
          Request Callout
        </button>
      </div>

      <div className="max-w-2xl mx-auto">
        <h3 className="text-lg font-semibold mb-4">Your Previous Callout Requests</h3>
        {loading ? (
          <p className="text-sm text-gray-500">Loading...</p>
        ) : !Array.isArray(callouts) || callouts.length === 0 ? (
          <p className="text-sm text-gray-500">You have not made any callout requests yet.</p>
        ) : (
          <div className="space-y-4">
            {callouts.map((callout) => (
              <div
                key={callout.id || callout._id}
                className="border border-gray-200 rounded-lg p-4 shadow-sm bg-white"
              >
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-semibold text-purple-700">
                    Expected Time: {formatTimeOption(callout.callOutTimeOption)}
                  </span>

                </div>

                <p className="text-sm mb-1 text-gray-800">Message: {callout.message}</p>

                {callout.doctor && (
                  <p className="text-xs text-gray-500">
                    Assigned Doctor: {callout.doctor.firstName} {callout.doctor.lastName}
                  </p>
                )}

                <p
                  className={`text-xs mt-2 inline-block px-2 py-1 rounded ${getStatusColor(
                    callout.status
                  )}`}
                >
                  Status: {formatStatus(callout.status)}
                </p>
                <p className="text-sm text-gray-500">
                  Created at: {new Date(callout.createdAt).toLocaleString()}
                </p>

              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 px-4">
          <div className="bg-white p-6 rounded shadow-lg max-w-md w-full relative">
            <button
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-700 text-2xl"
              onClick={() => setShowModal(false)}
            >
              &times;
            </button>
            <h3 className="text-lg font-semibold mb-3">Standalone Doctor Callout</h3>
            <p className="text-sm text-gray-600 mb-2">
              Provide details about your request and select your preferred response time.
            </p>

            <label className="block text-sm font-medium text-gray-700 mb-1">
              Select Response Time
            </label>
            <select
              value={callOutTimeOption}
              onChange={(e) => setcallOutTimeOption(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm mb-3"
            >
              <option value="">-- Select preferred time --</option>
              <option value="within_45mins">Within 45 mins – N120,000</option>
              <option value="1hr_45mins">Within 1 hr 45 mins – N75,000</option>
              <option value="3_5hrs">Within 3–5 hrs – N45,000</option>
            </select>

            <textarea
              value={callOutMessage}
              onChange={(e) => setCallOutMessage(e.target.value)}
              placeholder="Add any notes or instructions for the doctor..."
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm mb-3"
              rows={4}
            />

            <div className="flex justify-end gap-2">
              <button
                className="px-4 py-2 text-sm bg-gray-200 rounded hover:bg-gray-300"
                onClick={() => setShowModal(false)}
              >
                Cancel
              </button>
              <button
                className="px-4 py-2 text-sm bg-purple-600 text-white rounded hover:bg-purple-700"
                onClick={handleSendCallout}
              >
                Send Request
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

// Utility functions
function formatTimeOption(option) {
  switch (option) {
    case 'within_45mins': return 'Within 45 mins';
    case '1hr_45mins': return 'Within 1 hr 45 mins';
    case '3_5hrs': return 'Within 3–5 hrs';
    default: return 'Unknown';
  }
}

function formatStatus(status) {
  switch (status) {
    case 'pending': return 'Pending';
    case 'accepted': return 'Accepted';
    case 'rejected': return 'Rejected';
    default: return status || 'Unknown';
  }
}

function getStatusColor(status) {
  switch (status) {
    case 'pending': return 'bg-yellow-100 text-yellow-700';
    case 'accepted': return 'bg-green-100 text-green-700';
    case 'rejected': return 'bg-red-100 text-red-700';
    default: return 'bg-gray-100 text-gray-700';
  }
}
