"use client";

import { useEffect } from "react";
import PatientSidebar from "@/components/Sidebar/PatientSidebar";
import PatientMainContent from "@/components/Dashboard/PatientMainContent";

export default function PatientDashboard() {
  useEffect(() => {
    document.title = "Patient Dashboard | HealthcareConnect";
  }, []);

  return (
    <div className="flex">
      <PatientSidebar />
      <main className="ml-64 p-8 w-full bg-gray-300 min-h-screen text-black">
        <h1 className="text-2xl font-bold mb-4">Welcome, Patient</h1>
        <p>Access your appointments, consultations, test results, and packages here.</p>
        <PatientMainContent/>
      </main>
    </div>
  );
}
