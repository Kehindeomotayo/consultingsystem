export default function Notifications() {
    const notifications = [
      { message: 'Low stock alert for Paracetamol', date: '2025-04-19' },
      { message: 'New prescription for John Doe', date: '2025-04-18' },
      { message: 'New order for George Martin', date: '2025-04-15' },
    ];
  
    return (
      <div className="bg-white p-4 rounded-lg shadow">
        <h3 className="text-lg font-semibold mb-3">Notifications</h3>
        <ul>
          {notifications.map((notif, index) => (
            <li key={index} className="border-b py-2">
              <p>{notif.message}</p>
              <p className="text-sm text-gray-500">{notif.date}</p>
            </li>
          ))}
        </ul>
      </div>
    );
  }
  