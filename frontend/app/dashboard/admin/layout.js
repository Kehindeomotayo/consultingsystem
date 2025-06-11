// app/admin/layout.js
'use client'
import RequireAuth from "@/components/RequireAuth"
import { Sidebar } from "@/components/Dashboard/admin/Sidebar"
import { Header } from "@/components/Dashboard/admin/Header"

export default function AdminLayout({ children }) {
    return (
        <RequireAuth requiredRole="admin">
            <div className="flex h-screen bg-gray-50">
                <Sidebar />
                <div className="flex flex-col flex-1 overflow-hidden">
                    <Header />
                    <main className="flex-1 overflow-y-auto p-6">
                        {children}
                    </main>
                </div>
            </div>
        </RequireAuth>
    )
}