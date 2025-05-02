"use client";

import { useEffect } from "react";
import DoctorSidebar from "@/components/Sidebar/DoctorSidebar";
import DoctorMainContent from "@/components/Dashboard/DoctorMainContent";

export default function DoctorDashboard() {
  useEffect(() => {
    document.title = "Doctor Dashboard | HealthcareConnect";
  }, []);

  return (
    <div className="flex">
      <DoctorSidebar />
      <main className="ml-64 p-8 w-full bg-gray-300 min-h-screen text-black">
        <h1 className="text-2xl font-bold mb-4">Welcome, Doctor</h1>
        <p>View patient appointments, conduct consultations, and manage prescriptions.</p>
        <DoctorMainContent/>
      </main>
    </div>
  );
}
