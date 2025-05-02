import PatientSidebar from '@/components/Sidebar/PatientSidebar';

export default function PatientDashboard() {
  return (
    <div className="flex">
      <PatientSidebar />
      <main className="ml-64 p-8 w-full bg-gray-100 min-h-screen">
        <h1 className="text-2xl font-bold mb-4">Welcome, Patient</h1>
        <p>Access your appointments, consultations, test results, and packages here.</p>
      </main>
    </div>
  );
}