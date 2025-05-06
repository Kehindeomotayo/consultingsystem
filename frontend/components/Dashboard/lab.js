import LabSidebar from '@/components/Sidebar/LabSidebar';

export default function LabDashboard() {
  return (
    <div className="flex">
      <LabSidebar />
      <main className="ml-64 p-8 w-full bg-gray-100 min-h-screen">
        <h1 className="text-2xl font-bold mb-4">Welcome, Lab Technician</h1>
        <p>Upload and manage test results for patients and doctors.</p>
      </main>
    </div>
  );
}