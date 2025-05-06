"use client";
import { useEffect } from "react";
import { useRouter } from "next/router";

export default function DashboardLayout({ children, role }) {
  const router = useRouter();

  useEffect(() => {
    // to add auth/role check here later on
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-blue-900 text-white p-4">{role} Dashboard</nav>
      <main className="p-6">{children}</main>
    </div>
  );
}