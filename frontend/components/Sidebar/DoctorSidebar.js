import Link from 'next/link';

export default function DoctorSidebar() {
  return (
    <aside className="w-64 h-screen fixed bg-blue-900 text-white p-6 shadow-lg">
      <h2 className="text-2xl font-bold mb-10 text-center text-gray-100">Doctor Dashboard</h2>
      <nav className="space-y-6">
        <Link href="/dashboard/doctor" className="sidebar-link">
          Home
        </Link>
        <Link href="/dashboard/doctor/appointments" className="sidebar-link">
          Appointments
        </Link>
        <Link href="/dashboard/doctor/consultations" className="sidebar-link">
          Video Consultations
        </Link>
        <Link href="/dashboard/doctor/prescriptions" className="sidebar-link">
          Prescriptions
        </Link>
        <Link href="/dashboard/doctor/profile" className="sidebar-link">
          Profile
        </Link>
      </nav>
    </aside>
  );
}
