import Link from 'next/link';

export default function PharmacySidebar() {
  return (
    <aside className="w-64 h-screen fixed bg-blue-900 text-white p-6 shadow-lg">
      <h2 className="text-2xl font-bold mb-10 text-center text-gray-100">Pharmacy Dashboard</h2>
      <nav className="space-y-6">
        <Link href="/dashboard/pharmacy" className="sidebar-link">
          Home
        </Link>
        <Link href="/dashboard/pharmacy/prescriptions" className="sidebar-link">
          Prescriptions
        </Link>
        <Link href="/dashboard/pharmacy/messages" className="sidebar-link">
          Messages
        </Link>
        <Link href="/dashboard/pharmacy/profile" className="sidebar-link">
          Profile
        </Link>
      </nav>
    </aside>
  );
}
