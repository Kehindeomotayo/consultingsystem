import { Users, Calendar, UserPlus, FileText, MessageSquare, Bell } from 'lucide-react';
import clsx from 'clsx';
import Link from 'next/link';

export default function Sidebar({ sidebarOpen, setSidebarOpen }) {
  const doctorLinks = [
    { name: 'Dashboard', href: '/dashboard/doctor', icon: FileText },
    { name: 'Appointments', href: '/dashboard/doctor/consultations', icon: Calendar },
    { name: 'Messages', href: '/dashboard/doctor/messages', icon: MessageSquare },
    { name: 'Notifications', href: '/dashboard/doctor/notifications', icon: Bell },
    { name: 'Patient List', href: '/dashboard/doctor/patients', icon: UserPlus },
  ];

  return (
    <aside className={clsx(
      'bg-black shadow-md w-64 p-4 space-y-4 fixed inset-y-0 z-40 transform md:relative md:translate-x-0 transition-transform',
      {
        '-translate-x-full': !sidebarOpen,
        'translate-x-0': sidebarOpen
      }
    )}>
      <div className="flex justify-between items-center md:hidden">
        <h2 className="font-bold text-lg text-white">Doctor Dashboard</h2>
        <button onClick={() => setSidebarOpen(false)} className="text-white font-bold">X</button>
      </div>
      <nav>

        <ul className="space-y-3">
          <li>
            <Link
              href="/"
              className="flex items-center space-x-2 p-2 hover:bg-gray-800 rounded cursor-pointer text-white font-semibold text-xl"
            >
              HealthConnect
            </Link>
          </li>
          {doctorLinks.map(({ name, href, icon: Icon }) => (
            <li key={name}>
              <Link
                href={href}
                className="flex items-center space-x-2 hover:bg-gray-300 p-2 rounded cursor-pointer text-white"
              >
                <Icon className="w-5 h-5" />
                <span>{name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
