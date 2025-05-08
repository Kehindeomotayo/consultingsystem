'use client';

export default function Notification() {
  const notifications = [
    {
      id: 1,
      title: 'New Sample Request',
      message: 'You have received a new blood test sample from Dr. Kofi.',
      date: 'May 8, 2025',
    },
    {
      id: 2,
      title: 'Test Result Uploaded',
      message: 'You successfully uploaded test results for Patient #12456.',
      date: 'May 7, 2025',
    },
    {
      id: 3,
      title: 'Equipment Maintenance Due',
      message: 'Routine maintenance for centrifuge machine is scheduled this week.',
      date: 'May 6, 2025',
    },
    {
      id: 4,
      title: 'New Message from Doctor',
      message: 'Dr. Amina Mburu has sent a note regarding a pending report.',
      date: 'May 6, 2025',
    },
    {
      id: 5,
      title: 'Sample Pickup Reminder',
      message: 'Courier pickup scheduled for collected samples at 4:00 PM.',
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
