export default function RecentConsultations() {
    const consultations = [
      { patient: 'Jane Smith', date: 'May 2, 2025', notes: 'Follow-up on hypertension' },
      { patient: 'Samuel Otieno', date: 'May 1, 2025', notes: 'Prescribed antibiotics' },
      { patient: 'Fatima Ali', date: 'April 30, 2025', notes: 'Lab test recommended' },
    ];
  
    return (
      <div className="bg-white p-4 rounded-lg shadow">
        <h3 className="text-lg font-semibold mb-3">Recent Consultations</h3>
        <ul className="space-y-2">
          {consultations.map((consult, index) => (
            <li key={index} className="border-b pb-2">
              <p className="font-medium">{consult.patient}</p>
              <p className="text-sm text-gray-500">{consult.date}</p>
              <p className="text-sm text-gray-700">{consult.notes}</p>
            </li>
          ))}
        </ul>
      </div>
    );
  }
  