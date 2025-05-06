'use client';

export default function TestResults() {
  // Mock data; replace with fetched data from your backend
  const testResults = [
    {
      id: 1,
      testName: 'Blood Test',
      date: '2025-05-03',
      status: 'Completed',
      fileUrl: '/files/blood-test-result.pdf',
    },
    {
      id: 2,
      testName: 'X-Ray Chest',
      date: '2025-04-28',
      status: 'Pending',
      fileUrl: null,
    },
  ];

  return (
    <div className="bg-white p-4 rounded-lg shadow">
      <h3 className="text-lg font-semibold mb-3">Test Results</h3>
      <table className="w-full text-sm text-left border-collapse">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-2">Test Name</th>
            <th className="p-2">Date</th>
            <th className="p-2">Status</th>
            <th className="p-2">Result</th>
          </tr>
        </thead>
        <tbody>
          {testResults.map((test) => (
            <tr key={test.id} className="border-t">
              <td className="p-2">{test.testName}</td>
              <td className="p-2">{test.date}</td>
              <td className="p-2">{test.status}</td>
              <td className="p-2">
                {test.fileUrl ? (
                  <a
                    href={test.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 underline"
                  >
                    View Result
                  </a>
                ) : (
                  <span className="text-gray-500">Not Available</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
