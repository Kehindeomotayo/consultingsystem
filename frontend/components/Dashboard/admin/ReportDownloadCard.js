'use client';

export default function ReportDownloadCard() {
  return (
    <div className="bg-white p-4 rounded-lg shadow-md">
      <h2 className="text-lg font-semibold mb-2">Download Reports</h2>
      <p className="text-gray-600 mb-4">Export reports in PDF or Excel formats.</p>
      <div className="flex gap-3">
        <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded text-sm">
          Download PDF
        </button>
        <button className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded text-sm">
          Download Excel
        </button>
      </div>
    </div>
  );
}
