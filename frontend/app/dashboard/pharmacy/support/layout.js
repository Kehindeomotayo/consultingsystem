// app/admin/layout.js
'use client'
import RequireAuth from "@/components/RequireAuth"
import Navbar from '@/components/Dashboard/common/Navbar';
import Sidebar from '@/components/Dashboard/common/Sidebar';

export default function SupportLayout({ children }) {
    return (
        <RequireAuth requiredRole="pharmacy">
            <div className="flex h-screen bg-gray-50">
                <Sidebar />
                <div className="flex flex-col flex-1 overflow-hidden">
                    <Navbar />
                    <main className="flex-1 overflow-y-auto p-6">
                        {children}
                    </main>
                </div>
            </div>
        </RequireAuth>
    )
}