import { Users, Calendar, FileText, Clipboard, Bell } from 'lucide-react';
import clsx from 'clsx';
import Link from 'next/link';

export default function Sidebar({ sidebarOpen, setSidebarOpen }) {
  const pharmacyLinks = [
    { name: 'Dashboard', href: '/dashboard/pharmacy', icon: Users },
    { name: 'Prescription History', href: '/dashboard/pharmacy/prescription-history', icon: FileText },
    { name: 'Medication Inventory', href: '/dashboard/pharmacy/inventory', icon: Clipboard },
    { name: 'Orders', href: '/dashboard/pharmacy/orders', icon: Calendar },
    { name: 'Notifications', href: '/dashboard/pharmacy/notifications', icon: Bell },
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
        <h2 className="font-bold text-lg">Pharmacy</h2>
        <button onClick={() => setSidebarOpen(false)} className="text-black font-bold">X</button>
      </div>
      <nav>
        <ul className="space-y-3">
          {pharmacyLinks.map(({ name, href, icon: Icon }) => (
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
