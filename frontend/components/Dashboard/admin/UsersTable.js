export default function UsersTable() {
    const users = [
      { id: 1, name: 'Jane Doe', role: 'Patient', email: 'jane@example.com' },
      { id: 2, name: 'Dr. John Smith', role: 'Doctor', email: 'john@example.com' },
      { id: 3, name: 'Mark Allen', role: 'Patient', email: 'mark@example.com' },
    ];
  
    return (
      <div className="bg-white shadow rounded-lg overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="bg-gray-50 text-left">
              <th className="px-4 py-2">Name</th>
              <th className="px-4 py-2">Role</th>
              <th className="px-4 py-2">Email</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="border-t">
                <td className="px-4 py-2">{user.name}</td>
                <td className="px-4 py-2">{user.role}</td>
                <td className="px-4 py-2">{user.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  