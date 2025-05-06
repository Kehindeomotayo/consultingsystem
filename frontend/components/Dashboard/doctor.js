import DoctorSidebar from '@/components/Sidebar/DoctorSidebar';

export default function DoctorDashboard() {
  return (
    <div className="flex">
      <DoctorSidebar />
      <main className="ml-64 p-8 w-full bg-gray-100 min-h-screen">
        <h1 className="text-2xl font-bold mb-4">Welcome, Doctor</h1>
        <p>View patient appointments, conduct consultations, and manage prescriptions.</p>
      </main>
    </div>
  );
}