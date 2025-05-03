export default function NotificationsPanel() {
    const notifications = [
      'New message from patient John Doe',
      'Test result available for Mary Johnson',
      'Upcoming consultation in 1 hour',
      'You have 2 new referrals',
    ];
  
    return (
      <div className="bg-white p-4 rounded-lg shadow">
        <h3 className="text-lg font-semibold mb-3">Notifications</h3>
        <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
          {notifications.map((note, index) => (
            <li key={index}>{note}</li>
          ))}
        </ul>
      </div>
    );
  }
  