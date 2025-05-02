"use client";

import { useEffect } from "react";

export default function LabMainContent() {
  useEffect(() => {
    document.title = "Lab Main Content | HealthcareConnect";
  }, []);

  return (
    <div className="bg-blue-300 p-6 rounded-lg shadow-lg">
      <h2 className="text-xl font-bold mb-6">Laboratory Panel</h2>
      <section className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="p-4 bg-blue-900 text-white rounded-lg shadow-md hover:shadow-xl transition-shadow">
          <h3 className="text-lg font-semibold">Upload Results</h3>
          <p className="mt-2">Upload test results for patient records.</p>
        </div>
        <div className="p-4 bg-blue-900 text-white rounded-lg shadow-md hover:shadow-xl transition-shadow">
          <h3 className="text-lg font-semibold">Messages</h3>
          <p className="mt-2">View and respond to doctor/patient messages.</p>
        </div>
      </section>
    </div>
  );
}
