'use client';

export default function TestResultsSection() {
  const results = [
    {
      name: 'John Doe',
      test: 'Blood Test',
      status: 'Completed',
    },
    {
      name: 'Jane Smith',
      test: 'Urine Test',
      status: 'Pending',
    },
    {
      name: 'Mark Johnson',
      test: 'X-ray',
      status: 'Completed',
    },
  ];

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md">
      <h2 className="text-xl font-semibold mb-4">Recent Test Results</h2>
      <div className="space-y-4">
        {results.map((result, idx) => (
          <div
            key={idx}
            className="p-4 border rounded-lg flex justify-between items-center hover:shadow transition"
          >
            <div>
              <p className="font-semibold">{result.name}</p>
              <p className="text-sm text-gray-600">{result.test}</p>
            </div>
            <span
              className={`px-3 py-1 rounded-full text-sm font-medium ${
                result.status === 'Completed'
                  ? 'bg-green-100 text-green-700'
                  : 'bg-yellow-100 text-yellow-700'
              }`}
            >
              {result.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
