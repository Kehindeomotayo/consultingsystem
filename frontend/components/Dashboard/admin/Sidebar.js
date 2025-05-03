import { Users, Calendar, UserPlus, FileText } from 'lucide-react';
import clsx from 'clsx';

export default function Sidebar({ sidebarOpen, setSidebarOpen }) {
  return (
    <aside className={clsx(
      'bg-gray-400 shadow-md w-64 p-4 space-y-4 fixed inset-y-0 z-40 transform md:relative md:translate-x-0 transition-transform',
      {
        '-translate-x-full': !sidebarOpen,
        'translate-x-0': sidebarOpen
      }
    )}>
      <div className="flex justify-between items-center md:hidden">
        <h2 className="font-bold text-lg">Admin</h2>
        <button onClick={() => setSidebarOpen(false)}>X</button>
      </div>
      <nav>
        <ul className="space-y-3">
          <li className="flex items-center space-x-2 hover:bg-gray-300 p-2 rounded cursor-pointer"><Users className="w-5"/>Users</li>
          <li className="flex items-center space-x-2 hover:bg-gray-300 p-2 rounded cursor-pointer"><UserPlus className="w-5"/>Doctors</li>
          <li className="flex items-center space-x-2 hover:bg-gray-300 p-2 rounded cursor-pointer"><Calendar className="w-5"/>Consultations</li>
          <li className="flex items-center space-x-2 hover:bg-gray-300 p-2 rounded cursor-pointer"><FileText className="w-5"/>Reports</li>
        </ul>
      </nav>
    </aside>
  );
}
