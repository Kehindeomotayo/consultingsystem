import AdminSidebar from '@/components/Sidebar/AdminSidebar';

export default function AdminDashboard() {
  return (
    <div className="flex">
      <AdminSidebar />
      <main className="ml-64 p-8 w-full bg-gray-100 min-h-screen text-dark">
        <h1 className="text-2xl font-bold mb-4">Welcome, Admin</h1>
        <p>Manage platform users, roles, and settings. No access to patient records.</p>
      </main>
    </div>
  );
}