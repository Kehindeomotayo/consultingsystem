import {
  Users,
  Stethoscope,
  CalendarCheck,
  MailPlus
} from 'lucide-react';

export default function DoctorSummaryCards() {
  const stats = [
    { label: 'My Patients', count: 120, icon: Users },
    { label: 'Consultations Done', count: 75, icon: Stethoscope },
    { label: 'Upcoming Appointments', count: 15, icon: CalendarCheck },
    { label: 'Unread Messages', count: 8, icon: MailPlus },
  ];

  const colors = ['bg-blue-500', 'bg-green-500', 'bg-yellow-500', 'bg-red-500'];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <div
            key={stat.label}
            className={`text-white rounded-lg shadow p-4 ${colors[index % colors.length]}`}
          >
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
