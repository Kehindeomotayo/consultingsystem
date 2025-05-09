'use client';

export default function ConsultationsReport() {
  const totalConsultations = 540;
  const monthlyAverage = 45;

  return (
    <div className="bg-white p-4 rounded-lg shadow-md">
      <h2 className="text-lg font-semibold mb-2">Consultation Summary</h2>
      <p className="text-gray-600">Total Consultations: <strong>{totalConsultations}</strong></p>
      <p className="text-gray-600">Monthly Average: <strong>{monthlyAverage}</strong></p>
      <p className="mt-2 text-sm text-gray-500">Updated on: {new Date().toLocaleDateString()}</p>
    </div>
  );
}
