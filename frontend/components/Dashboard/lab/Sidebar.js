import { FileText, Calendar, Users, Clipboard, Bell } from 'lucide-react';
import clsx from 'clsx';
import Link from 'next/link';

export default function Sidebar({ sidebarOpen, setSidebarOpen }) {
  const labLinks = [
    { name: 'Dashboard', href: '/dashboard/lab', icon: Users },
    { name: 'Upcoming Samples', href: '/dashboard/lab/upcoming-samples', icon: Calendar },
    { name: 'Test Results', href: '/dashboard/lab/test-results', icon: FileText },
    { name: 'Sample Tracking', href: '/dashboard/lab/sample-tracking', icon: Clipboard },
    { name: 'Notifications', href: '/dashboard/lab/notifications', icon: Bell },
  ];

  return (
    <aside className={clsx(
      'bg-gray-400 shadow-md w-64 p-4 space-y-4 fixed inset-y-0 z-40 transform md:relative md:translate-x-0 transition-transform',
      {
        '-translate-x-full': !sidebarOpen,
        'translate-x-0': sidebarOpen
      }
    )}>
      <div className="flex justify-between items-center md:hidden">
        <h2 className="font-bold text-lg">Lab</h2>
        <button onClick={() => setSidebarOpen(false)} className="text-black font-bold">X</button>
      </div>
      <nav>
        <ul className="space-y-3">
          {labLinks.map(({ name, href, icon: Icon }) => (
            <li key={name}>
              <Link
                href={href}
                className="flex items-center space-x-2 hover:bg-gray-300 p-2 rounded cursor-pointer text-black"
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
