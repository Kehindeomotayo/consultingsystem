"use client";

import { useEffect } from "react";

export default function AdminMainContent() {
  useEffect(() => {
    // Set page title for the admin main content
    document.title = "Admin Main Content | HealthcareConnect";
  }, []);

  return (
    <div className="bg-blue-300 p-6 rounded-lg shadow-lg">
      <h2 className="text-xl font-bold mb-6">Platform Management</h2>
      
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="p-4 bg-blue-900 text-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
          <h3 className="text-lg font-semibold">Manage Users</h3>
          <p className="mt-2">View, add, or edit platform users.</p>
        </div>
        
        <div className="p-4 bg-blue-900 text-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
          <h3 className="text-lg font-semibold">Manage Roles</h3>
          <p className="mt-2">Assign roles and manage user permissions.</p>
        </div>
        
        <div className="p-4 bg-blue-900 text-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
          <h3 className="text-lg font-semibold">Platform Settings</h3>
          <p className="mt-2">Manage system settings and configurations.</p>
        </div>
      </section>

      <section className="mt-8">
        <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
        <div className="bg-gray-100 p-4 rounded-lg shadow-md">
          <ul className="space-y-4">
            <li>
              <span className="font-bold">User Registration</span>: New user registered successfully.
            </li>
            <li>
              <span className="font-bold">Role Assignment</span>: Admin role assigned to John Doe.
            </li>
            <li>
              <span className="font-bold">Settings Update</span>: Platform settings updated.
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
