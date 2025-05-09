'use client';

export default function Notification() {
  const notifications = [
    {
      id: 1,
      title: 'New Prescription Received',
      message: 'You have received a prescription request from Dr. Kofi for Patient #12689.',
      date: 'May 8, 2025',
    },
    {
      id: 2,
      title: 'Prescription Fulfilled',
      message: 'Prescription for Patient #12456 has been marked as fulfilled.',
      date: 'May 7, 2025',
    },
    {
      id: 3,
      title: 'Low Stock Alert: Amoxicillin',
      message: 'Amoxicillin stock is below the minimum threshold. Consider restocking.',
      date: 'May 7, 2025',
    },
    {
      id: 4,
      title: 'Message from Dr. Amina Mburu',
      message: 'Doctor has inquired about availability of Chronic Illness Meds for Patient #12934.',
      date: 'May 6, 2025',
    },
    {
      id: 5,
      title: 'Delivery Reminder',
      message: 'Scheduled delivery for prescription order #ORD748 will be picked up at 3:00 PM.',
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
