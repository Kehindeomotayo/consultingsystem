import { MessageSquareText, CalendarPlus, FilePlus } from 'lucide-react';

export default function QuickActions() {
  const actions = [
    { label: 'Book Appointment', icon: CalendarPlus },
    { label: 'Send Message', icon: MessageSquareText },
    { label: 'Upload Medical File', icon: FilePlus },
  ];

  return (
    <div className="bg-white p-4 rounded-lg shadow">
      <h3 className="text-lg font-semibold mb-3">Quick Actions</h3>
      <div className="flex flex-wrap gap-2">
        {actions.map(({ label, icon: Icon }) => (
          <button
            key={label}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition text-sm"
          >
            <Icon className="w-4 h-4" />
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
