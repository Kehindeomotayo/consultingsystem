'use client';

import { useState, useEffect } from 'react';

export default function ConsultationNotes({ consultation }) {
  const [notes, setNotes] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    // Fetch existing notes for the consultation
    const fetchNotes = async () => {
      try {
        const res = await fetch(`/api/consultations/${consultation.id}/notes`);
        const data = await res.json();
        setNotes(data.notes || '');
      } catch (error) {
        console.error('Failed to fetch notes:', error);
      }
    };

    fetchNotes();
  }, [consultation]);

  const handleSave = async () => {
    setSaving(true);
    try {
      await fetch(`/api/consultations/${consultation.id}/notes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ notes }),
      });
      alert('Notes saved successfully.');
    } catch (error) {
      console.error('Failed to save notes:', error);
      alert('Error saving notes.');
    }
    setSaving(false);
  };

  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="text-lg font-semibold mb-2">Consultation Notes</h2>
      <textarea
        className="w-full p-2 border rounded h-40"
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        placeholder="Write your notes here..."
      />
      <button
        onClick={handleSave}
        disabled={saving}
        className="mt-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        {saving ? 'Saving...' : 'Save Notes'}
      </button>
    </div>
  );
}
