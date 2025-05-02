"use client";

import { useEffect } from "react";

export default function DoctorMainContent() {
  useEffect(() => {
    document.title = "Doctor Main Content | HealthcareConnect";
  }, []);

  return (
    <div className="bg-blue-300 p-6 rounded-lg shadow-lg">
      <h2 className="text-xl font-bold mb-6">Doctor Panel</h2>
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="p-4 bg-blue-900 text-white rounded-lg shadow-md hover:shadow-xl transition-shadow">
          <h3 className="text-lg font-semibold">Appointments</h3>
          <p className="mt-2">View and manage your upcoming appointments.</p>
        </div>
        <div className="p-4 bg-blue-900 text-white rounded-lg shadow-md hover:shadow-xl transition-shadow">
          <h3 className="text-lg font-semibold">Video Consultations</h3>
          <p className="mt-2">Join or schedule virtual consultations.</p>
        </div>
        <div className="p-4 bg-blue-900 text-white rounded-lg shadow-md hover:shadow-xl transition-shadow">
          <h3 className="text-lg font-semibold">Prescriptions</h3>
          <p className="mt-2">Create and manage prescriptions for patients.</p>
        </div>
      </section>
    </div>
  );
}
