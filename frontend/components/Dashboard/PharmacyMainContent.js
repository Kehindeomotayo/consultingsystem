"use client";

import { useEffect } from "react";

export default function PharmacyMainContent() {
  useEffect(() => {
    document.title = "Pharmacy Main Content | HealthcareConnect";
  }, []);

  return (
    <div className="bg-blue-300 p-6 rounded-lg shadow-lg">
      <h2 className="text-xl font-bold mb-6">Pharmacy Panel</h2>
      <section className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="p-4 bg-blue-900 text-white rounded-lg hover:shadow-xl transition-shadow">
          <h3 className="text-lg font-semibold">Prescriptions</h3>
          <p className="mt-2">View prescriptions and dispense medication.</p>
        </div>
        <div className="p-4 bg-blue-900 text-white rounded-lg hover:shadow-xl transition-shadow">
          <h3 className="text-lg font-semibold">Messages</h3>
          <p className="mt-2">Communicate with doctors and patients.</p>
        </div>
      </section>
    </div>
  );
}
