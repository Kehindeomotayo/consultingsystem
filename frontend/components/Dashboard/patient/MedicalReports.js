'use client';

export default function MedicalReports() {
  return (
    <div className="bg-white shadow rounded-xl p-4">
      <h2 className="text-xl font-semibold mb-4">Medical Reports</h2>
      <div className="space-y-3">
        <div className="border p-3 rounded">
          <p className="font-medium">Blood Test - April 2025</p>
          <p className="text-sm text-gray-600">Normal ranges observed. No anomalies.</p>
        </div>
        <div className="border p-3 rounded">
          <p className="font-medium">X-ray - March 2025</p>
          <p className="text-sm text-gray-600">Mild inflammation in the left knee joint.</p>
        </div>
      </div>
    </div>
  );
}
