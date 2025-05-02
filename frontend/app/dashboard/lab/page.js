"use client";

import { useEffect } from "react";
import LabSidebar from "@/components/Sidebar/LabSidebar";
import LabMainContent from "@/components/Dashboard/LabMainContent";

export default function LabDashboard() {
  useEffect(() => {
    document.title = "Lab Dashboard | HealthcareConnect";
  }, []);

  return (
    <div className="flex">
      <LabSidebar />
      <main className="ml-64 p-8 w-full bg-gray-300 min-h-screen text-black">
        <h1 className="text-2xl font-bold mb-4">Welcome, Lab</h1>
        <p>Upload and manage test results for patients and doctors.</p>
        <LabMainContent/>
      </main>
    </div>
  );
}
