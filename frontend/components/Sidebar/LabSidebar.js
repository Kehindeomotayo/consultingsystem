import Link from 'next/link';

export default function LabSidebar() {
  return (
    <aside className="w-64 h-screen fixed bg-blue-900 text-white p-6 shadow-lg">
      <h2 className="text-2xl font-bold mb-10 text-center text-gray-100">Lab Dashboard</h2>
      <nav className="space-y-6">
        <Link href="/dashboard/lab" className="sidebar-link">
          Home
        </Link>
        <Link href="/dashboard/lab/upload" className="sidebar-link">
          Upload Results
        </Link>
        <Link href="/dashboard/lab/messages" className="sidebar-link">
          Messages
        </Link>
        <Link href="/dashboard/lab/profile" className="sidebar-link">
          Profile
        </Link>
      </nav>
    </aside>
  );
}
