"use client";

import { useEffect } from "react";
import PharmacySidebar from "@/components/Sidebar/PharmacySidebar";
import PharmacyMainContent from "@/components/Dashboard/PharmacyMainContent";

export default function PharmacyDashboard() {
  useEffect(() => {
    document.title = "Pharmacy Dashboard | HealthcareConnect";
  }, []);

  return (
    <div className="flex">
      <PharmacySidebar />
      <main className="ml-64 p-8 w-full bg-gray-100 min-h-screen text-black">
        <h1 className="text-2xl font-bold mb-4">Welcome, Pharmacy</h1>
        <p>Receive and manage prescriptions and referrals from doctors.</p>
        <PharmacyMainContent/>
      </main>
    </div>
  );
}
