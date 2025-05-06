"use client";

import { useEffect } from "react";

export default function PatientMainContent() {
  useEffect(() => {
    document.title = "Patient Main Content | HealthcareConnect";
  }, []);

  return (
    <div className="bg-blue-300 p-6 rounded-lg shadow-lg">
      <h2 className="text-xl font-bold mb-6">Patient Portal</h2>
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="p-4 bg-blue-900 text-white rounded-lg hover:shadow-xl transition-shadow">
          <h3 className="text-lg font-semibold">Appointments</h3>
          <p className="mt-2">Book and view upcoming appointments.</p>
        </div>
        <div className="p-4 bg-blue-900 text-white rounded-lg hover:shadow-xl transition-shadow">
          <h3 className="text-lg font-semibold">Consult History</h3>
          <p className="mt-2">Review your past consultations and notes.</p>
        </div>
        <div className="p-4 bg-blue-900 text-white rounded-lg hover:shadow-xl transition-shadow">
          <h3 className="text-lg font-semibold">Test Results</h3>
          <p className="mt-2">Access lab test results securely.</p>
        </div>
        <div className="p-4 bg-blue-900 text-white rounded-lg hover:shadow-xl transition-shadow">
          <h3 className="text-lg font-semibold">Packages</h3>
          <p className="mt-2">Explore available consultation packages.</p>
        </div>
      </section>
    </div>
  );
}
