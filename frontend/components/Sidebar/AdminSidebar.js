import Link from "next/link";

export default function AdminSidebar() {
  return (
    <aside className="w-64 h-screen fixed bg-blue-900 text-white p-6 shadow-lg">
      <h2 className="text-2xl font-bold mb-10 text-center text-gray-100" >Admin Dashboard</h2>
      <nav className="space-y-6">
        <Link href="/dashboard/admin" className="sidebar-link">
          Home
        </Link>
        <Link href="/dashboard/admin/users" className="sidebar-link">
          Manage Users
        </Link>
        <Link href="/dashboard/admin/roles" className="sidebar-link">
          Manage Roles
        </Link>
        <Link href="/dashboard/admin/settings" className="sidebar-link">
          Platform Settings
        </Link>
        <Link href="/dashboard/admin/profile" className="sidebar-link">
          Profile
        </Link>
      </nav>
    </aside>
  );
}
