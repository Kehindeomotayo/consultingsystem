import { Stethoscope, CalendarClock, FileText, Bell } from 'lucide-react';

export default function PatientSummaryCards() {
  const stats = [
    { label: 'Doctors Consulted', count: 4, icon: Stethoscope },
    { label: 'Upcoming Appointments', count: 2, icon: CalendarClock },
    { label: 'Medical Reports', count: 10, icon: FileText },
    { label: 'New Notifications', count: 3, icon: Bell },
  ];

  const colors = ['bg-blue-500', 'bg-yellow-500', 'bg-green-500', 'bg-red-500'];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <div key={stat.label} className={`text-white rounded-lg shadow p-4 ${colors[index % colors.length]}`}>
            <div className="flex items-center gap-2 mb-2">
              <Icon className="w-5 h-5 opacity-90" />
              <h3 className="text-sm opacity-80">{stat.label}</h3>
            </div>
            <p className="text-2xl font-bold">{stat.count}</p>
          </div>
        );
      })}
    </div>
  );
}
