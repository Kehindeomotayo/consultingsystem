// app/admin/layout.js
'use client'
import RequireAuth from "@/components/RequireAuth"
import { Sidebar } from "@/components/Dashboard/pharmacy/Sidebar"
import { Header } from "@/components/Dashboard/pharmacy/Header"

export default function PharmacyLayout({ children }) {
    return (
        <RequireAuth requiredRole="pharmacy">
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