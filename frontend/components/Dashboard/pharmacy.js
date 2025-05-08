import PharmacySidebar from '@/components/Sidebar/PharmacySidebar';

export default function PharmacyDashboard() {
  return (
    <div className="flex">
      <PharmacySidebar />
      <main className="ml-64 p-8 w-full bg-gray-100 min-h-screen">
        <h1 className="text-2xl font-bold mb-4">Welcome, Pharmacy</h1>
        <p>Receive and manage prescriptions and referrals from doctors.</p>
      </main>
    </div>
  );
}