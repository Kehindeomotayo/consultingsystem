"use client";

import { useEffect } from "react";
import AdminSidebar from "@/components/Sidebar/AdminSidebar";
import AdminMainContent from "@/components/Dashboard/AdminMainContent";

export default function AdminDashboard() {
  useEffect(() => {
    document.title = "Admin Dashboard | HealthcareConnect";
  }, []);

  return (
    <div className="flex">
      <AdminSidebar />
      <main className="p-8 w-full bg-gray-300 min-h-screen text-black">
        <div className="container-fluid mt-6">
          <h1 className="mt-6 text-2xl font-bold mb-4">Welcome, Admin</h1>
          <p className="mb-2">Manage platform users, roles, and settings. No access to patient records.</p>
          <AdminMainContent />
          {/* Add any additional admin-specific components or content here */}
          {/* <div className="mt-8">
          <h2 className="text-xl font-semibold mb-4">Admin Actions</h2>
          <p>Here we can manage users, roles, and settings.</p>      
          */}
        </div>
      </main>
    </div>
  );
}
