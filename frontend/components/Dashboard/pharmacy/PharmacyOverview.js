export default function PharmacyOverview() {
    return (
      <div className="bg-white p-4 rounded-lg shadow">
        <h3 className="text-lg font-semibold mb-3">Pharmacy Overview</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="bg-blue-500 text-white p-4 rounded-lg">
            <h4 className="text-sm">Total Prescriptions</h4>
            <p className="text-2xl font-bold">320</p>
          </div>
          <div className="bg-green-500 text-white p-4 rounded-lg">
            <h4 className="text-sm">Total Inventory</h4>
            <p className="text-2xl font-bold">250 Items</p>
          </div>
          <div className="bg-yellow-500 text-white p-4 rounded-lg">
            <h4 className="text-sm">Orders Pending</h4>
            <p className="text-2xl font-bold">15</p>
          </div>
        </div>
      </div>
    );
  }
  