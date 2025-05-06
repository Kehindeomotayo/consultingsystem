export default function MedicationInventory() {
    const inventory = [
      { name: 'Aspirin', quantity: 50 },
      { name: 'Paracetamol', quantity: 120 },
      { name: 'Ibuprofen', quantity: 75 },
    ];
  
    return (
      <div className="bg-white p-4 rounded-lg shadow">
        <h3 className="text-lg font-semibold mb-3">Medication Inventory</h3>
        <table className="min-w-full table-auto">
          <thead>
            <tr>
              <th className="py-2 px-4">Medicine</th>
              <th className="py-2 px-4">Quantity</th>
            </tr>
          </thead>
          <tbody>
            {inventory.map((item, index) => (
              <tr key={index}>
                <td className="py-2 px-4">{item.name}</td>
                <td className="py-2 px-4">{item.quantity}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  