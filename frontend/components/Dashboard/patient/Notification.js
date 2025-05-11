'use client';

export default function Notification() {

  const notifications = [
    {
      id: 1,
      title: 'Appointment Confirmed',
      message: 'Your appointment with Dr. Kofi is confirmed.',
      date: 'May 8, 2025',
    },
    {
      id: 2,
      title: 'New Message Received',
      message: 'You have a new message from Dr. Wanjiku.',
      date: 'May 7, 2025',
    },
    {
      id: 3,
      title: 'Test Results Available',
      message: 'Your lab test results are now available for viewing.',
      date: 'May 6, 2025',
    },
    {
      id: 4,
      title: 'Prescription Ready',
      message: 'Your prescription from Dr. Amina Mburu is ready at Green Pharmacy.',
      date: 'May 6, 2025',
    },
    {
      id: 5,
      title: 'Consultation Reminder',
      message: 'Reminder: Your consultation with Dr. Njoroge is tomorrow at 11:00 AM.',
      date: 'May 5, 2025',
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
