'use client';

export default function Notification() {
  const notifications = [
    {
      id: 1,
      title: 'New Appointment Booked',
      message: 'John Doe has booked a consultation for May 10, 2025 at 3:00 PM.',
      date: 'May 8, 2025',
    },
    {
      id: 2,
      title: 'Lab Report Uploaded',
      message: 'Lab results for Patient Jane Smith have been uploaded.',
      date: 'May 7, 2025',
    },
  ];

  return (
    <div className="bg-white shadow rounded-lg p-4 space-y-4">
      {notifications.map((note) => (
        <div key={note.id} className="border-b pb-3 last:border-b-0">
          <h3 className="font-medium text-blue-600">{note.title}</h3>
          <p className="text-gray-700 text-sm">{note.message}</p>
          <p className="text-xs text-gray-500 mt-1">{note.date}</p>
        </div>
      ))}
    </div>
  );
}
