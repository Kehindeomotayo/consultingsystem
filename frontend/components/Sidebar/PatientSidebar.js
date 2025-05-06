import Link from 'next/link';

export default function PatientSidebar() {
  return (
    <aside className="w-64 h-screen fixed bg-blue-900 text-white p-6 shadow-lg">
      <h2 className="text-2xl font-bold mb-10 text-center text-gray-100">Patient Dashboard</h2>
      <nav className="space-y-6">
        <Link href="/dashboard/patient" className="sidebar-link">
          Home
        </Link>
        <Link href="/dashboard/patient/appointments" className="sidebar-link">
          Appointments
        </Link>
        <Link href="/dashboard/patient/history" className="sidebar-link">
          Consult History
        </Link>
        <Link href="/dashboard/patient/results" className="sidebar-link">
          Test Results
        </Link>
        <Link href="/dashboard/patient/packages" className="sidebar-link">
          Packages
        </Link>
        <Link href="/dashboard/patient/profile" className="sidebar-link">
          Profile
        </Link>
      </nav>
    </aside>
  );
}
