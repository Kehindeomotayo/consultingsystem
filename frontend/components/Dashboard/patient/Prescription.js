'use client';

export default function Prescription() {
  return (
    <div className="bg-white shadow rounded-xl p-4">
      <h2 className="text-xl font-semibold mb-2">Prescriptions</h2>
      <ul className="space-y-2">
        <li className="border p-2 rounded">Amoxicillin 500mg - Twice daily for 7 days</li>
        <li className="border p-2 rounded">Paracetamol 1g - As needed for pain</li>
      </ul>
    </div>
  );
}
